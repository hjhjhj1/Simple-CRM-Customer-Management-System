<template>
  <div class="app-container">
    <el-container>
      <el-header class="header">
        <div class="logo">
          <el-icon size="24"><User /></el-icon>
          <span>简易CRM客户管理系统</span>
        </div>
        <div class="header-right">
          <el-button type="primary" @click="showReminders = true">
            <el-icon><Bell /></el-icon>
            今日提醒
            <el-badge :value="reminderCount" :hidden="reminderCount === 0" class="item">
            </el-badge>
          </el-button>
        </div>
      </el-header>
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>

    <el-dialog
      title="今日需跟进客户"
      v-model="showReminders"
      width="600px"
    >
      <div v-if="todayReminders.length > 0">
        <el-table :data="todayReminders" style="width: 100%">
          <el-table-column prop="name" label="客户姓名" width="120" />
          <el-table-column prop="company" label="公司" width="180" />
          <el-table-column prop="nextFollowTime" label="提醒时间" width="160" />
          <el-table-column label="操作" width="120">
            <template #default="scope">
              <el-button type="primary" text @click="goToCustomer(scope.row.id)">
                查看详情
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div v-else class="no-reminders">
        <el-icon size="48" color="#909399"><CheckCircle /></el-icon>
        <p>今日没有需要跟进的客户</p>
      </div>
    </el-dialog>

    <el-dialog
      title="跟进提醒"
      v-model="showPopupReminder"
      width="500px"
      :close-on-click-modal="false"
    >
      <div class="reminder-content">
        <el-icon size="32" color="#F56C6C"><Warning /></el-icon>
        <div class="reminder-info">
          <p class="reminder-title">以下客户需要跟进：</p>
          <ul class="reminder-list">
            <li v-for="customer in popupReminders" :key="customer.id">
              <span class="customer-name">{{ customer.name }}</span>
              <span class="company">{{ customer.company }}</span>
              <span class="time">{{ customer.nextFollowTime }}</span>
            </li>
          </ul>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="handleReminderAction('view')">查看全部</el-button>
        <el-button @click="handleReminderAction('later')">稍后提醒</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElNotification } from 'element-plus'
import { getTodayReminders } from './data/mockData'

const router = useRouter()
const showReminders = ref(false)
const showPopupReminder = ref(false)
const popupReminders = ref([])

const todayReminders = computed(() => getTodayReminders())
const reminderCount = computed(() => todayReminders.value.length)

const goToCustomer = (id) => {
  showReminders.value = false
  router.push(`/customers/${id}`)
}

const handleReminderAction = (action) => {
  if (action === 'view') {
    showPopupReminder.value = false
    showReminders.value = true
  } else {
    showPopupReminder.value = false
  }
}

onMounted(() => {
  if (todayReminders.value.length > 0) {
    setTimeout(() => {
      popupReminders.value = todayReminders.value.slice(0, 5)
      showPopupReminder.value = true
      
      ElNotification({
        title: '跟进提醒',
        message: `您有 ${todayReminders.value.length} 位客户需要跟进`,
        type: 'warning',
        duration: 5000
      })
    }, 1000)
  }
})
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.header {
  background-color: #409eff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: bold;
}

.main {
  padding: 20px;
}

.no-reminders {
  text-align: center;
  padding: 40px;
  color: #909399;
}

.reminder-content {
  display: flex;
  gap: 16px;
  padding: 10px 0;
}

.reminder-info {
  flex: 1;
}

.reminder-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 10px;
  color: #303133;
}

.reminder-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.reminder-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #ebeef5;
}

.reminder-list li:last-child {
  border-bottom: none;
}

.customer-name {
  font-weight: bold;
  color: #409eff;
  min-width: 80px;
}

.company {
  color: #606266;
  flex: 1;
}

.time {
  color: #909399;
  font-size: 12px;
}

.item {
  margin-left: 10px;
}
</style>
