<template>
  <div class="reminders">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <h2>今日需跟进客户</h2>
          <el-button type="primary" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <div v-if="reminders.length > 0">
        <el-table :data="reminders" style="width: 100%">
          <el-table-column type="index" label="序号" width="60" />
          <el-table-column prop="name" label="客户姓名" width="120">
            <template #default="scope">
              <el-link type="primary" @click="goToCustomer(scope.row.id)">
                {{ scope.row.name }}
              </el-link>
            </template>
          </el-table-column>
          <el-table-column prop="company" label="公司" min-width="150" />
          <el-table-column prop="position" label="职位" width="120" />
          <el-table-column prop="phone" label="电话" width="140" />
          <el-table-column prop="status" label="状态" width="120">
            <template #default="scope">
              <el-tag :type="getStatusType(scope.row.status)" effect="dark">
                {{ statusMap[scope.row.status].label }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="nextFollowTime" label="提醒时间" width="160">
            <template #default="scope">
              <span class="reminder-time">
                <el-icon size="14"><Clock /></el-icon>
                {{ scope.row.nextFollowTime }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="lastFollowTime" label="上次跟进时间" width="160" />
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="scope">
              <el-button type="primary" text @click="goToCustomer(scope.row.id)">
                查看详情
              </el-button>
              <el-button type="primary" text @click="handleAddFollow(scope.row)">
                立即跟进
              </el-button>
              <el-button type="warning" text @click="handleDelay(scope.row)">
                延后
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div v-else class="no-reminders">
        <el-icon size="80" color="#409eff"><CheckCircle /></el-icon>
        <h3>今日没有需要跟进的客户</h3>
        <p>您可以通过添加跟进记录来设置提醒时间</p>
      </div>
    </el-card>

    <el-dialog
      v-model="followDialogVisible"
      title="添加跟进记录"
      width="500px"
    >
      <el-form
        ref="followFormRef"
        :model="followForm"
        :rules="followFormRules"
        label-width="100px"
      >
        <el-form-item label="跟进方式" prop="type">
          <el-select v-model="followForm.type" placeholder="请选择跟进方式" style="width: 100%;">
            <el-option
              v-for="(value, key) in followTypeMap"
              :key="key"
              :label="value.label"
              :value="key"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="跟进内容" prop="content">
          <el-input
            v-model="followForm.content"
            type="textarea"
            :rows="4"
            placeholder="请输入跟进内容"
          />
        </el-form-item>
        <el-form-item label="下次提醒时间" prop="nextFollowTime">
          <el-date-picker
            v-model="followForm.nextFollowTime"
            type="datetime"
            placeholder="选择下次跟进时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
            style="width: 100%;"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="followDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFollowForm">确定</el-button>
      </template>
    </el-dialog>

    <el-dialog
      v-model="delayDialogVisible"
      title="延后提醒"
      width="400px"
    >
      <el-form label-width="100px">
        <el-form-item label="延后时间">
          <el-select v-model="delayTime" placeholder="选择延后时间" style="width: 100%;">
            <el-option label="1小时后" value="1h" />
            <el-option label="2小时后" value="2h" />
            <el-option label="半天后" value="12h" />
            <el-option label="明天" value="1d" />
            <el-option label="自定义" value="custom" />
          </el-select>
        </el-form-item>
        <el-form-item label="自定义时间" v-if="delayTime === 'custom'">
          <el-date-picker
            v-model="customDelayTime"
            type="datetime"
            placeholder="选择延后时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
            style="width: 100%;"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="delayDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitDelay">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  statusMap, 
  followTypeMap, 
  getTodayReminders,
  updateCustomer,
  addFollowRecord
} from '../data/mockData'

const router = useRouter()

const reminders = ref([])
const followDialogVisible = ref(false)
const delayDialogVisible = ref(false)
const currentCustomer = ref(null)
const delayTime = ref('1h')
const customDelayTime = ref('')

const followForm = ref({
  type: '',
  content: '',
  nextFollowTime: ''
})

const followFormRef = ref(null)

const followFormRules = {
  type: [
    { required: true, message: '请选择跟进方式', trigger: 'change' }
  ],
  content: [
    { required: true, message: '请输入跟进内容', trigger: 'blur' }
  ]
}

const getStatusType = (status) => {
  const typeMap = {
    potential: 'primary',
    interested: 'warning',
    converted: 'success',
    lost: 'danger'
  }
  return typeMap[status] || 'info'
}

const refreshData = () => {
  reminders.value = getTodayReminders()
}

const goToCustomer = (id) => {
  router.push(`/customers/${id}`)
}

const handleAddFollow = (row) => {
  currentCustomer.value = row
  followForm.value = {
    type: '',
    content: '',
    nextFollowTime: ''
  }
  followDialogVisible.value = true
}

const handleDelay = (row) => {
  currentCustomer.value = row
  delayTime.value = '1h'
  customDelayTime.value = ''
  delayDialogVisible.value = true
}

const submitFollowForm = async () => {
  const valid = await followFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  const customerId = currentCustomer.value.id
  const record = {
    type: followForm.value.type,
    content: followForm.value.content
  }
  
  addFollowRecord(customerId, record)
  
  if (followForm.value.nextFollowTime) {
    updateCustomer(customerId, {
      nextFollowTime: followForm.value.nextFollowTime
    })
  } else {
    updateCustomer(customerId, {
      nextFollowTime: null
    })
  }
  
  refreshData()
  ElMessage.success('跟进记录添加成功')
  followDialogVisible.value = false
}

const submitDelay = () => {
  let newTime = ''
  
  if (delayTime.value === 'custom') {
    if (!customDelayTime.value) {
      ElMessage.warning('请选择自定义时间')
      return
    }
    newTime = customDelayTime.value
  } else {
    const now = new Date()
    switch (delayTime.value) {
      case '1h':
        now.setHours(now.getHours() + 1)
        break
      case '2h':
        now.setHours(now.getHours() + 2)
        break
      case '12h':
        now.setHours(now.getHours() + 12)
        break
      case '1d':
        now.setDate(now.getDate() + 1)
        break
    }
    newTime = now.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).replace(/\//g, '-')
  }
  
  updateCustomer(currentCustomer.value.id, {
    nextFollowTime: newTime
  })
  
  refreshData()
  ElMessage.success('提醒已延后')
  delayDialogVisible.value = false
}

onMounted(() => {
  refreshData()
})
</script>

<style scoped>
.reminders {
  padding: 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h2 {
  margin: 0;
  font-size: 18px;
  color: #303133;
}

.reminder-time {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #f56c6c;
  font-weight: bold;
}

.no-reminders {
  text-align: center;
  padding: 60px 20px;
  color: #909399;
}

.no-reminders h3 {
  font-size: 20px;
  color: #409eff;
  margin: 20px 0 10px 0;
}

.no-reminders p {
  font-size: 14px;
}
</style>
