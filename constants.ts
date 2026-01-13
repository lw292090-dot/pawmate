
import { Pet, Species, Gender, ChatMessage, Application } from './types';

export const MOCK_PETS: Pet[] = [
  {
    id: '1',
    name: 'Bella',
    species: Species.DOG,
    breed: '金毛',
    age: '2岁',
    gender: Gender.FEMALE,
    distance: '1.2公里',
    location: '上海 · 静安',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAmXhbHKAVyDD2Q2vWQeVXcrWHpxFfLcogr34aeoOGTU5H_iAhk2Rm3z5JWr6Zl9AzU3w4LHWLF-cm0K2qn6lMIrw4zCzOGtM-Y3yFbfERhy1BNn_KCfNtmQ9_5-C4eP3Mv9WHAhhMUmUqwufbQ4I1dCFy6coUA3Ni87BdePFP6cvvJe6w2YW9yC8c6d65XQo9FjS0VZ98mZq3_LzlIBL1Js-vwdma5o5RIfpee6KdUmMmlgEe8KZWz9NQ7iJUa5hmE4UB4oY42i0k',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAifWkcwGWjXBIcqvDc7Dp78hXx5QgY8U40pu5-P8obWwleQdfoCTgfgQixONmJuN0k8Rdmt6h7XjoL75QgbaTiLc1Pfsw98TFbIoc5CKWNPp6oFh-VkCmgaPlIFvC6M8YK6bv2Sp9If92pG-R2T8A1DsRde9ed9rYLRn8FLmqK0Z_igOm54Vve-h2hh8ETFdXr6gXJlX3YG1e8V3zXrS-yUvltr4HntkhNltFx2we7LFZbYkNdeSDCRU2mnp4QIv-3Ma5x-E76Tdo'
    ],
    isVaccinated: true,
    isNeutered: true,
    isFriendly: true,
    about: 'Bella 性格温顺，非常亲人。她喜欢在草地上奔跑，也喜欢安静地躺在主人脚边。由于工作原因无法继续照料，希望为她寻找一个充满爱的终生之家。',
    requirements: ['需要有围栏的院子', '能与其他狗狗友好相处', '需要每日运动'],
    rescuer: {
      name: '守护爪爪救助站',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiuoogvxcDihZmI_OWqRhgNl3640MSstJkYcOJV7sTVWTOnexdrHFrTAkU0f1Euyc0dfAXViajkIA2IXk66kXTdlOdbhVhbRrWEqUYhuSGaO1jo-zQeNVqn0LSjLSDIre3KJjv1DfsnsGoHGzwIi_e8y5jtGwKlbKAmXBOGuQk_JQhs2coiD-M9bzNdvjxTHrmaVDzHjUydem89l--a0Oe3gzpjNfJqgwfXkA02lS-52HoQI7FXaV76XxRuj1IC_S1-uuNX3NLnXQ',
      postedAt: '2天前'
    },
    weight: '25 kg',
    height: '55 cm',
    healthStatus: '健康状况良好',
    status: 'searching'
  },
  {
    id: '2',
    name: 'Max',
    species: Species.DOG,
    breed: '柯基',
    age: '4岁',
    gender: Gender.MALE,
    distance: '5.2公里',
    location: '上海 · 徐汇',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAkTuno2kMhlx1WfyV2rj3XaifBfeuZ_1RvfKR08EPd0_Tavv4kobOzce4pgdsqvi3TsIpOBHreKtqBV-Lt4GappTHL2MrR8-utMsUHopKOTeofdAHr2KQuORZaeZkkvcfAvJl5QfeWZlojhXG7F-ljlnmE2oXqExSF2LkOdmc6h11e15bTbeq0TQ48b8HKWc5rarXjFC336m4gqIbSQPx2lu2CUajgoyAkRGzltc55sQrcgsz7WBj8R5MYhdvTGb7GtOjsdnnWryU'],
    isVaccinated: true,
    isNeutered: true,
    isFriendly: true,
    about: 'Max 是只活泼的柯基，腿短心大。他非常聪明，会很多指令。',
    requirements: ['不建议与小孩独处', '定期体检'],
    rescuer: {
      name: '城市救助中心',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAXcn3EUGNRKmN0nbjUs4BEblyOO2EOI0SqcZ9Uq6Hdw-v_9rbwvBhylR0RNUNN2xTWfBKzzHtqGb122C9SpXWtnB8X_pI5VG_4mp7wBaxzyGTYoABOgiGd4HfyZkpmUVbovK0jwFoiJMElbyzYS5swHX0j34u3n8MFfsdQNTwJUsHW0dJpOpS_dXSMzxzQjRtILRT-9K-O8E_hAGMdDEwZKe8hgTTjOIBubB9rlseIXhmXQA4wwfLGerOpa2_o8WJnM5u6a4P3Gw',
      postedAt: '昨天'
    },
    status: 'searching'
  },
  {
    id: '3',
    name: 'Luna',
    species: Species.CAT,
    breed: '暹罗猫',
    age: '3岁',
    gender: Gender.FEMALE,
    distance: '4.5公里',
    location: '上海 · 浦东',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBSRB5aPn06qh7U2eLh2-sORqGtj9Zxsak5qh3OYSYPd1loiD5voeC_On9lh09gQNjJ1BfewkprKp6BWeFpjqLi91JjFkDCFr_huR6htzQI5yMP4H4_oO8FZj7Q8GzO-VsROqJ2W7ezKNmQqjT0MX7X5Fr6KcC2j0bWDOVV3tcnW77RJHnmOHnz6qzo2JFAjDFa2GzISRIanCiI4NIKSWiW8JIJX3VoK-yBxwu6HmikdDm4UsStoprVm5XsRQ21KpvP76kGw0Az36E'],
    isVaccinated: true,
    isNeutered: true,
    isFriendly: true,
    about: '优雅的暹罗猫，有点高冷但混熟了很粘人。',
    requirements: ['室内喂养', '定期驱虫'],
    rescuer: {
      name: '张女士',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFWX0Vr4A1zHPvY19Sx76U-UttOCNwF0EuRnZ6XV9bepu9IfMdqECyDIXcZyTr03V70wQT5zOsEBA1zSAVh4PEmTmWkmCJquhaGjycow7JLtpoF4k3c910IxXcKPGIFBEoxsSkVpvQE698hd1CJEHkxHmAbtyUoRXDzNLDVMFMPKWqoJuaNYb6GGK9O1afERwijBKKYzI8mN5WLRC1pUwYwOBApwwvDkvPDN-OWOrtCYRog53yxlHjLXq7mWPnPUfVbqDUWz5TpOY',
      postedAt: '3天前'
    },
    status: 'searching'
  }
];

export const MOCK_CHATS: ChatMessage[] = [
  {
    id: 'c1',
    senderName: '快乐爪爪救助站',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGt8Dxi0RQU2Z3A2OHryC_4dDt-xQDSs-7K0RMpRaU9scssMNIDo84FpGc6H_aEgegvaOyjl_8urf-Z4leCd0mWm4yfibLt4VsLFrtlOHB6KZC-69krKryXGccaSFL_mAQQdJsCQaoeO9T-lPN-U2he0gt14Zi49b4oyEbgeLy0beuCgPxHFglPo2lWcKSVAHSBvIrmg9wiuEp0-jJsfM--vxKL0hC7nj905TdX7j9XsxrC78bQJdroD1muQ7zaeWNGBczfEidL0I',
    lastMessage: '您好！那只金毛还提供领养吗？我们非常有兴趣。',
    time: '上午 10:30',
    unreadCount: 1
  },
  {
    id: 'c2',
    senderName: '城市救助中心',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAXcn3EUGNRKmN0nbjUs4BEblyOO2EOI0SqcZ9Uq6Hdw-v_9rbwvBhylR0RNUNN2xTWfBKzzHtqGb122C9SpXWtnB8X_pI5VG_4mp7wBaxzyGTYoABOgiGd4HfyZkpmUVbovK0jwFoiJMElbyzYS5swHX0j34u3n8MFfsdQNTwJUsHW0dJpOpS_dXSMzxzQjRtILRT-9K-O8E_hAGMdDEwZKe8hgTTjOIBubB9rlseIXhmXQA4wwfLGerOpa2_o8WJnM5u6a4P3Gw',
    lastMessage: '太好了，周六下午2点见！别忘了带身份证。',
    time: '昨天'
  },
  {
    id: 'c3',
    senderName: '张女士 (救助者)',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFWX0Vr4A1zHPvY19Sx76U-UttOCNwF0EuRnZ6XV9bepu9IfMdqECyDIXcZyTr03V70wQT5zOsEBA1zSAVh4PEmTmWkmCJquhaGjycow7JLtpoF4k3c910IxXcKPGIFBEoxsSkVpvQE698hd1CJEHkxHmAbtyUoRXDzNLDVMFMPKWqoJuaNYb6GGK9O1afERwijBKKYzI8mN5WLRC1pUwYwOBApwwvDkvPDN-OWOrtCYRog53yxlHjLXq7mWPnPUfVbqDUWz5TpOY',
    lastMessage: '这是您要的兽医记录。一切看起来都很正常！',
    time: '周一'
  }
];

export const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'a1',
    applicantName: '张伟',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJxy_cCqlY_D1C4VHZBCVa8YyyZiNNfpzRLAF6nSfUjAwy2mkSso_7CKgefuoGugw7SjRwy776hW_pbsWxFVCYHuCvv-n7cvgLp-1NQi-tHzPixBXhIQi6AY91RVPLJxmvBYt3QksLi4psohM0aQiJUoIrqvmAgmTxvWz3qPVzTrWCA3G--p-Cgs38suq3K3cE1FH76IyquYhxu9Fmn4DslHzIzNXVEHd72EOMNi5rdv9EJon3uCTNN4wD6m_GO9jUuoDYt1U5jWM',
    matchPercentage: 98,
    status: 'new',
    appliedTime: '刚刚申请',
    tags: ['自有住房', '10年养狗经验', '自由职业'],
    quote: '我非常有信心能照顾好 Buddy，期待面试。'
  },
  {
    id: 'a2',
    applicantName: '李敏',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrk2cWyGu43iGM3tM31j742VMMBHEl0uBr13A73RbiRHqUuT37ec38lpZwE_UgOKMk_7QCFe3SMQoat_oexE3TLrcMxHFXtaKKa3R6LFzq7RhX65MC34uE-vGvo3lF1Zmdc8Ulftfl7wQdn5YfZzUoQBcO53aeGFa8oBlWLVMOK68sX2EVgTNQzWIdPNUtDarR_XTCqfN6b23zijMi1o3LDwVZWnIr151bdNSIw9wkumoUHXBmSs2vnV1djdAK7MR73vBaT8Kb84E',
    matchPercentage: 92,
    status: 'chatting',
    appliedTime: '活跃于 2 小时前',
    tags: ['大户型', '多次领养经历'],
    quote: '我家里有一个大院子，之前养过一只拉布拉多，非常喜欢大型犬...'
  }
];
