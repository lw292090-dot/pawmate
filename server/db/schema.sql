-- Drop existing tables to ensure a clean schema (because IF NOT EXISTS won't update existing tables)
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS applications CASCADE;
DROP TABLE IF EXISTS favorites CASCADE;
DROP TABLE IF EXISTS pets CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles Table (Users & Rescuers)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID NOT NULL PRIMARY KEY,
  email TEXT UNIQUE,
  name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user', -- 'user', 'rescuer', 'admin'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 2. Pets Table
CREATE TABLE IF NOT EXISTS pets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  species TEXT NOT NULL, -- 'DOG', 'CAT', 'OTHER'
  breed TEXT,
  age TEXT,
  gender TEXT, -- 'MALE', 'FEMALE'
  price DECIMAL(10, 2) DEFAULT 0, -- Adoption fee if any, or just 0
  
  -- Location info
  distance TEXT,
  location TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  
  -- Media
  images TEXT[], -- Array of image URLs
  
  -- Status checks
  is_vaccinated BOOLEAN DEFAULT false,
  is_neutered BOOLEAN DEFAULT false,
  is_friendly BOOLEAN DEFAULT true,
  
  -- Description
  about TEXT,
  requirements TEXT[],
  
  -- Physical traits
  weight TEXT,
  height TEXT,
  health_status TEXT,
  
  -- Metadata
  status TEXT DEFAULT 'searching', -- 'searching', 'adopted', 'pending'
  views INTEGER DEFAULT 0,
  favorites_count INTEGER DEFAULT 0,
  
  -- Foreign Keys
  rescuer_id UUID REFERENCES profiles(id),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 3. Applications Table
CREATE TABLE IF NOT EXISTS applications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  pet_id UUID REFERENCES pets(id),
  applicant_id UUID REFERENCES profiles(id),
  
  status TEXT DEFAULT 'new', -- 'new', 'chatting', 'processed', 'rejected', 'approved'
  match_percentage INTEGER DEFAULT 0,
  
  -- Form data
  quote TEXT,
  tags TEXT[], -- e.g. ['Has Yard', 'Experienced']
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 4. Messages Table
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  application_id UUID REFERENCES applications(id),
  sender_id UUID REFERENCES profiles(id),
  receiver_id UUID REFERENCES profiles(id),
  
  content TEXT,
  is_read BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 5. Favorites/Saved Pets (Optional)
CREATE TABLE IF NOT EXISTS favorites (
  user_id UUID REFERENCES profiles(id),
  pet_id UUID REFERENCES pets(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  PRIMARY KEY (user_id, pet_id)
);

-- RLS (Row Level Security) Policies (Simplified for initial setup)
-- Note: 'ALTER TABLE ... ENABLE ROW LEVEL SECURITY' is idempotent in Postgres (it won't error if already enabled),
-- but we wrap in a block or just let it run.
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Allow public read for pets (Drop policy if exists to avoid error on rerun, or ensure names are unique)
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);

DROP POLICY IF EXISTS "Pets are viewable by everyone" ON pets;
CREATE POLICY "Pets are viewable by everyone" ON pets FOR SELECT USING (true);

-- Authenticated users can insert
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
CREATE POLICY "Users can insert their own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Rescuers can update their own pets
DROP POLICY IF EXISTS "Rescuers can update own pets" ON pets;
CREATE POLICY "Rescuers can update own pets" ON pets FOR UPDATE USING (auth.uid() = rescuer_id);


-- ==========================================
-- SEED DATA (Demo Data) with Foreign Keys
-- ==========================================

DO $$
DECLARE
  -- Profile IDs
  rescuer_id_1 UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11'; -- 守护爪爪救助站
  rescuer_id_2 UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12'; -- 城市救助中心
  rescuer_id_3 UUID := 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13'; -- 张女士
  user_id_1 UUID := 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b11';    -- 申请人：张伟 (Applicant for Bella)
  user_id_2 UUID := 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b12';    -- 申请人：李敏 (Applicant for Max)

  -- Pet IDs
  pet_id_bella UUID := 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c11';
  pet_id_max UUID := 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c12';
  pet_id_luna UUID := 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c13';
  
  -- Application IDs
  app_id_1 UUID := 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380d11';
  app_id_2 UUID := 'd0eebc99-9c0b-4ef8-bb6d-6bb9bd380d12';

BEGIN

  -- 1. Insert Profiles
  INSERT INTO public.profiles (id, email, name, avatar_url, role)
  VALUES 
  (rescuer_id_1, 'shelter1@example.com', '守护爪爪救助站', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiuoogvxcDihZmI_OWqRhgNl3640MSstJkYcOJV7sTVWTOnexdrHFrTAkU0f1Euyc0dfAXViajkIA2IXk66kXTdlOdbhVhbRrWEqUYhuSGaO1jo-zQeNVqn0LSjLSDIre3KJjv1DfsnsGoHGzwIi_e8y5jtGwKlbKAmXBOGuQk_JQhs2coiD-M9bzNdvjxTHrmaVDzHjUydem89l--a0Oe3gzpjNfJqgwfXkA02lS-52HoQI7FXaV76XxRuj1IC_S1-uuNX3NLnXQ', 'rescuer'),
  (rescuer_id_2, 'center@example.com', '城市救助中心', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAXcn3EUGNRKmN0nbjUs4BEblyOO2EOI0SqcZ9Uq6Hdw-v_9rbwvBhylR0RNUNN2xTWfBKzzHtqGb122C9SpXWtnB8X_pI5VG_4mp7wBaxzyGTYoABOgiGd4HfyZkpmUVbovK0jwFoiJMElbyzYS5swHX0j34u3n8MFfsdQNTwJUsHW0dJpOpS_dXSMzxzQjRtILRT-9K-O8E_hAGMdDEwZKe8hgTTjOIBubB9rlseIXhmXQA4wwfLGerOpa2_o8WJnM5u6a4P3Gw', 'rescuer'),
  (rescuer_id_3, 'zhang@example.com', '张女士', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFWX0Vr4A1zHPvY19Sx76U-UttOCNwF0EuRnZ6XV9bepu9IfMdqECyDIXcZyTr03V70wQT5zOsEBA1zSAVh4PEmTmWkmCJquhaGjycow7JLtpoF4k3c910IxXcKPGIFBEoxsSkVpvQE698hd1CJEHkxHmAbtyUoRXDzNLDVMFMPKWqoJuaNYb6GGK9O1afERwijBKKYzI8mN5WLRC1pUwYwOBApwwvDkvPDN-OWOrtCYRog53yxlHjLXq7mWPnPUfVbqDUWz5TpOY', 'rescuer'),
  (user_id_1, 'zhangwei@example.com', '张伟', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJxy_cCqlY_D1C4VHZBCVa8YyyZiNNfpzRLAF6nSfUjAwy2mkSso_7CKgefuoGugw7SjRwy776hW_pbsWxFVCYHuCvv-n7cvgLp-1NQi-tHzPixBXhIQi6AY91RVPLJxmvBYt3QksLi4psohM0aQiJUoIrqvmAgmTxvWz3qPVzTrWCA3G--p-Cgs38suq3K3cE1FH76IyquYhxu9Fmn4DslHzIzNXVEHd72EOMNi5rdv9EJon3uCTNN4wD6m_GO9jUuoDYt1U5jWM', 'user'),
  (user_id_2, 'limin@example.com', '李敏', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrk2cWyGu43iGM3tM31j742VMMBHEl0uBr13A73RbiRHqUuT37ec38lpZwE_UgOKMk_7QCFe3SMQoat_oexE3TLrcMxHFXtaKKa3R6LFzq7RhX65MC34uE-vGvo3lF1Zmdc8Ulftfl7wQdn5YfZzUoQBcO53aeGFa8oBlWLVMOK68sX2EVgTNQzWIdPNUtDarR_XTCqfN6b23zijMi1o3LDwVZWnIr151bdNSIw9wkumoUHXBmSs2vnV1djdAK7MR73vBaT8Kb84E', 'user')
  ON CONFLICT (id) DO NOTHING;

  -- 2. Insert Pets
  INSERT INTO public.pets (id, name, species, breed, age, gender, distance, location, images, is_vaccinated, is_neutered, is_friendly, about, requirements, weight, height, health_status, status, rescuer_id)
  VALUES
  (
    pet_id_bella,
    'Bella',
    'DOG',
    '金毛',
    '2岁',
    'FEMALE',
    '1.2公里',
    '上海 · 静安',
    ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuAmXhbHKAVyDD2Q2vWQeVXcrWHpxFfLcogr34aeoOGTU5H_iAhk2Rm3z5JWr6Zl9AzU3w4LHWLF-cm0K2qn6lMIrw4zCzOGtM-Y3yFbfERhy1BNn_KCfNtmQ9_5-C4eP3Mv9WHAhhMUmUqwufbQ4I1dCFy6coUA3Ni87BdePFP6cvvJe6w2YW9yC8c6d65XQo9FjS0VZ98mZq3_LzlIBL1Js-vwdma5o5RIfpee6KdUmMmlgEe8KZWz9NQ7iJUa5hmE4UB4oY42i0k', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAifWkcwGWjXBIcqvDc7Dp78hXx5QgY8U40pu5-P8obWwleQdfoCTgfgQixONmJuN0k8Rdmt6h7XjoL75QgbaTiLc1Pfsw98TFbIoc5CKWNPp6oFh-VkCmgaPlIFvC6M8YK6bv2Sp9If92pG-R2T8A1DsRde9ed9rYLRn8FLmqK0Z_igOm54Vve-h2hh8ETFdXr6gXJlX3YG1e8V3zXrS-yUvltr4HntkhNltFx2we7LFZbYkNdeSDCRU2mnp4QIv-3Ma5x-E76Tdo'],
    true, true, true,
    'Bella 性格温顺，非常亲人。她喜欢在草地上奔跑，也喜欢安静地躺在主人脚边。由于工作原因无法继续照料，希望为她寻找一个充满爱的终生之家。',
    ARRAY['需要有围栏的院子', '能与其他狗狗友好相处', '需要每日运动'],
    '25 kg', '55 cm', '健康状况良好',
    'searching',
    rescuer_id_1
  ),
  (
    pet_id_max,
    'Max',
    'DOG',
    '柯基',
    '4岁',
    'MALE',
    '5.2公里',
    '上海 · 徐汇',
    ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuAkTuno2kMhlx1WfyV2rj3XaifBfeuZ_1RvfKR08EPd0_Tavv4kobOzce4pgdsqvi3TsIpOBHreKtqBV-Lt4GappTHL2MrR8-utMsUHopKOTeofdAHr2KQuORZaeZkkvcfAvJl5QfeWZlojhXG7F-ljlnmE2oXqExSF2LkOdmc6h11e15bTbeq0TQ48b8HKWc5rarXjFC336m4gqIbSQPx2lu2CUajgoyAkRGzltc55sQrcgsz7WBj8R5MYhdvTGb7GtOjsdnnWryU'],
    true, true, true,
    'Max 是只活泼的柯基，腿短心大。他非常聪明，会很多指令。',
    ARRAY['不建议与小孩独处', '定期体检'],
    '12 kg', '30 cm', '健康，需控制体重',
    'searching',
    rescuer_id_2
  ),
  (
    pet_id_luna,
    'Luna',
    'CAT',
    '暹罗猫',
    '3岁',
    'FEMALE',
    '4.5公里',
    '上海 · 浦东',
    ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuBSRB5aPn06qh7U2eLh2-sORqGtj9Zxsak5qh3OYSYPd1loiD5voeC_On9lh09gQNjJ1BfewkprKp6BWeFpjqLi91JjFkDCFr_huR6htzQI5yMP4H4_oO8FZj7Q8GzO-VsROqJ2W7ezKNmQqjT0MX7X5Fr6KcC2j0bWDOVV3tcnW77RJHnmOHnz6qzo2JFAjDFa2GzISRIanCiI4NIKSWiW8JIJX3VoK-yBxwu6HmikdDm4UsStoprVm5XsRQ21KpvP76kGw0Az36E'],
    true, true, true,
    '优雅的暹罗猫，有点高冷但混熟了很粘人。',
    ARRAY['室内喂养', '定期驱虫'],
    '4 kg', '25 cm', '健康',
    'searching',
    rescuer_id_3
  )
  ON CONFLICT (id) DO NOTHING;

  -- 3. Insert Applications
  INSERT INTO public.applications (id, pet_id, applicant_id, status, match_percentage, quote, tags)
  VALUES
  (
    app_id_1,
    pet_id_bella,
    user_id_1,
    'new',
    98,
    '我非常有信心能照顾好 Buddy，期待面试。',
    ARRAY['自有住房', '10年养狗经验', '自由职业']
  ),
  (
    app_id_2,
    pet_id_max,
    user_id_2,
    'chatting',
    92,
    '我家里有一个大院子，之前养过一只拉布拉多，非常喜欢大型犬...',
    ARRAY['大户型', '多次领养经历']
  )
  ON CONFLICT (id) DO NOTHING;

  -- 4. Insert Messages
  INSERT INTO public.messages (application_id, sender_id, receiver_id, content, is_read)
  VALUES
  (app_id_1, rescuer_id_1, user_id_1, '您好！那只金毛还提供领养吗？我们非常有兴趣。', false),
  (app_id_1, user_id_1, rescuer_id_1, '是的，还在的。您什么时候方便来看？', false),
  (app_id_2, rescuer_id_2, user_id_2, '太好了，周六下午2点见！别忘了带身份证。', false)
  ON CONFLICT (id) DO NOTHING;

END $$;
