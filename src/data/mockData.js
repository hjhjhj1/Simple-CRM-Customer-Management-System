const customers = [
  {
    id: 1,
    name: '张三',
    company: '科技有限公司',
    position: '技术总监',
    phone: '13800138001',
    email: 'zhangsan@tech.com',
    status: 'potential',
    lastFollowTime: '2026-04-20 10:30',
    nextFollowTime: '2026-04-21 14:00',
    remarks: '对我们的产品很感兴趣，需要进一步沟通'
  },
  {
    id: 2,
    name: '李四',
    company: '创新科技集团',
    position: '产品经理',
    phone: '13800138002',
    email: 'lisi@innovation.com',
    status: 'interested',
    lastFollowTime: '2026-04-19 16:00',
    nextFollowTime: '2026-04-21 10:00',
    remarks: '已发送产品方案，等待回复'
  },
  {
    id: 3,
    name: '王五',
    company: '未来科技有限公司',
    position: 'CEO',
    phone: '13800138003',
    email: 'wangwei@future.com',
    status: 'converted',
    lastFollowTime: '2026-04-15 09:00',
    nextFollowTime: '2026-04-25 11:00',
    remarks: '已签约，合同金额50万'
  },
  {
    id: 4,
    name: '赵六',
    company: '数据科技公司',
    position: 'CTO',
    phone: '13800138004',
    email: 'zhaoliu@data.com',
    status: 'lost',
    lastFollowTime: '2026-04-10 14:30',
    nextFollowTime: null,
    remarks: '选择了竞争对手，价格原因'
  },
  {
    id: 5,
    name: '孙七',
    company: '智能科技有限公司',
    position: '运营总监',
    phone: '13800138005',
    email: 'sunqi@smart.com',
    status: 'potential',
    lastFollowTime: '2026-04-18 11:00',
    nextFollowTime: '2026-04-22 15:00',
    remarks: '初步接触，需要了解更多功能'
  }
]

const followRecords = {
  1: [
    {
      id: 101,
      customerId: 1,
      type: 'phone',
      content: '电话沟通，了解了客户的基本需求，客户对我们的数据分析功能很感兴趣',
      time: '2026-04-18 09:30',
      userId: 1,
      userName: '销售A'
    },
    {
      id: 102,
      customerId: 1,
      type: 'wechat',
      content: '微信发送了产品资料和报价单，客户表示会仔细查看',
      time: '2026-04-19 14:00',
      userId: 1,
      userName: '销售A'
    },
    {
      id: 103,
      customerId: 1,
      type: 'phone',
      content: '电话跟进，客户表示已经看了资料，对价格有些疑问，需要进一步讨论',
      time: '2026-04-20 10:30',
      userId: 1,
      userName: '销售A'
    }
  ],
  2: [
    {
      id: 201,
      customerId: 2,
      type: 'email',
      content: '发送了产品方案邮件，详细介绍了我们的功能和优势',
      time: '2026-04-15 10:00',
      userId: 2,
      userName: '销售B'
    },
    {
      id: 202,
      customerId: 2,
      type: 'visit',
      content: '上门拜访，演示了产品功能，客户团队很感兴趣，提出了一些定制需求',
      time: '2026-04-18 14:30',
      userId: 2,
      userName: '销售B'
    },
    {
      id: 203,
      customerId: 2,
      type: 'wechat',
      content: '微信跟进，客户表示正在内部讨论，会尽快给出反馈',
      time: '2026-04-19 16:00',
      userId: 2,
      userName: '销售B'
    }
  ],
  3: [
    {
      id: 301,
      customerId: 3,
      type: 'phone',
      content: '初次电话沟通，了解到客户有ERP系统升级需求',
      time: '2026-03-20 09:00',
      userId: 1,
      userName: '销售A'
    },
    {
      id: 302,
      customerId: 3,
      type: 'visit',
      content: '上门拜访，详细了解客户需求，演示了我们的解决方案',
      time: '2026-03-25 14:00',
      userId: 1,
      userName: '销售A'
    },
    {
      id: 303,
      customerId: 3,
      type: 'email',
      content: '发送了详细的技术方案和报价单',
      time: '2026-04-01 10:00',
      userId: 1,
      userName: '销售A'
    },
    {
      id: 304,
      customerId: 3,
      type: 'phone',
      content: '电话沟通价格细节，客户对报价表示认可，进入合同讨论阶段',
      time: '2026-04-08 15:00',
      userId: 1,
      userName: '销售A'
    },
    {
      id: 305,
      customerId: 3,
      type: 'visit',
      content: '最终签约，合同金额50万，开始实施准备',
      time: '2026-04-15 09:00',
      userId: 1,
      userName: '销售A'
    }
  ],
  4: [
    {
      id: 401,
      customerId: 4,
      type: 'phone',
      content: '初次联系，客户表示有数据分析需求',
      time: '2026-04-05 10:00',
      userId: 2,
      userName: '销售B'
    },
    {
      id: 402,
      customerId: 4,
      type: 'email',
      content: '发送了产品介绍和报价',
      time: '2026-04-06 14:00',
      userId: 2,
      userName: '销售B'
    },
    {
      id: 403,
      customerId: 4,
      type: 'phone',
      content: '客户反馈价格过高，对比了竞争对手，选择了其他供应商',
      time: '2026-04-10 14:30',
      userId: 2,
      userName: '销售B'
    }
  ],
  5: [
    {
      id: 501,
      customerId: 5,
      type: 'phone',
      content: '初次电话沟通，了解到客户正在寻找客户管理系统',
      time: '2026-04-16 09:00',
      userId: 1,
      userName: '销售A'
    },
    {
      id: 502,
      customerId: 5,
      type: 'wechat',
      content: '微信发送了产品演示视频和操作手册',
      time: '2026-04-17 15:00',
      userId: 1,
      userName: '销售A'
    },
    {
      id: 503,
      customerId: 5,
      type: 'phone',
      content: '电话跟进，客户表示正在研究产品，需要了解更多关于数据分析的功能',
      time: '2026-04-18 11:00',
      userId: 1,
      userName: '销售A'
    }
  ]
}

const statusMap = {
  potential: { label: '潜在客户', color: '#409eff' },
  interested: { label: '意向客户', color: '#e6a23c' },
  converted: { label: '成交客户', color: '#67c23a' },
  lost: { label: '流失客户', color: '#f56c6c' }
}

const followTypeMap = {
  phone: { label: '电话', icon: 'Phone' },
  wechat: { label: '微信', icon: 'ChatDotRound' },
  visit: { label: '拜访', icon: 'OfficeBuilding' },
  email: { label: '邮件', icon: 'Message' }
}

const getTodayReminders = () => {
  const today = new Date().toISOString().split('T')[0]
  return customers.filter(customer => {
    if (!customer.nextFollowTime) return false
    const followDate = customer.nextFollowTime.split(' ')[0]
    return followDate === today
  })
}

const getCustomerById = (id) => {
  return customers.find(customer => customer.id === parseInt(id))
}

const getFollowRecordsByCustomerId = (customerId) => {
  return followRecords[customerId] || []
}

const updateCustomer = (id, data) => {
  const index = customers.findIndex(customer => customer.id === parseInt(id))
  if (index !== -1) {
    customers[index] = { ...customers[index], ...data }
    return customers[index]
  }
  return null
}

const addFollowRecord = (customerId, record) => {
  if (!followRecords[customerId]) {
    followRecords[customerId] = []
  }
  const newRecord = {
    id: Date.now(),
    customerId: parseInt(customerId),
    ...record,
    time: new Date().toLocaleString('zh-CN', { 
      year: 'numeric', 
      month: '2-digit', 
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).replace(/\//g, '-'),
    userId: 1,
    userName: '当前用户'
  }
  followRecords[customerId].unshift(newRecord)
  
  const customerIndex = customers.findIndex(customer => customer.id === parseInt(customerId))
  if (customerIndex !== -1) {
    customers[customerIndex].lastFollowTime = newRecord.time
  }
  
  return newRecord
}

const getFilteredCustomers = (searchText, statusFilter) => {
  return customers.filter(customer => {
    const matchSearch = !searchText || 
      customer.name.includes(searchText) || 
      customer.company.includes(searchText) || 
      customer.phone.includes(searchText)
    
    const matchStatus = !statusFilter || customer.status === statusFilter
    
    return matchSearch && matchStatus
  })
}

export {
  customers,
  followRecords,
  statusMap,
  followTypeMap,
  getTodayReminders,
  getCustomerById,
  getFollowRecordsByCustomerId,
  updateCustomer,
  addFollowRecord,
  getFilteredCustomers
}
