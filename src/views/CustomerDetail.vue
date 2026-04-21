<template>
  <div class="customer-detail">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item>
              <el-link @click="goBack">客户列表</el-link>
            </el-breadcrumb-item>
            <el-breadcrumb-item>{{ customer.name }} - 客户详情</el-breadcrumb-item>
          </el-breadcrumb>
          <div>
            <el-button type="primary" @click="handleAddFollow">
              <el-icon><Plus /></el-icon>
              添加跟进
            </el-button>
            <el-button @click="handleEdit">
              <el-icon><Edit /></el-icon>
              编辑信息
            </el-button>
          </div>
        </div>
      </template>

      <el-row :gutter="20">
        <el-col :span="8">
          <div class="basic-info">
            <div class="info-header">
              <el-avatar :size="64" class="avatar">
                {{ customer.name && customer.name.charAt(0) }}
              </el-avatar>
              <div class="header-info">
                <h3>{{ customer.name || '加载中...' }}</h3>
                <el-tag :type="getStatusType(customer.status)" effect="dark" v-if="customer.status && statusMap[customer.status]">
                  {{ statusMap[customer.status].label }}
                </el-tag>
              </div>
            </div>
            <el-divider />
            <div class="info-list">
              <div class="info-item">
                <span class="label">公司：</span>
                <span class="value">{{ customer.company }}</span>
              </div>
              <div class="info-item">
                <span class="label">职位：</span>
                <span class="value">{{ customer.position }}</span>
              </div>
              <div class="info-item">
                <span class="label">电话：</span>
                <span class="value">{{ customer.phone }}</span>
              </div>
              <div class="info-item" v-if="customer.email">
                <span class="label">邮箱：</span>
                <span class="value">{{ customer.email }}</span>
              </div>
              <div class="info-item" v-if="customer.lastFollowTime">
                <span class="label">最近跟进：</span>
                <span class="value">{{ customer.lastFollowTime }}</span>
              </div>
              <div class="info-item" v-if="customer.nextFollowTime">
                <span class="label">下次提醒：</span>
                <span class="value highlight">{{ customer.nextFollowTime }}</span>
              </div>
              <div class="info-item" v-if="customer.remarks">
                <span class="label">备注：</span>
                <span class="value">{{ customer.remarks }}</span>
              </div>
            </div>
          </div>
        </el-col>

        <el-col :span="16">
          <div class="follow-records">
            <h4>跟进记录</h4>
            <el-timeline>
              <el-timeline-item
                v-for="record in followRecords"
                :key="record.id"
                :timestamp="record.time"
                placement="top"
              >
                <el-card shadow="never" class="record-card">
                  <template #header>
                    <div class="record-header">
                      <div class="record-type">
                        <el-tag :type="getFollowTypeColor(record.type)" effect="dark" v-if="followTypeMap[record.type]">
                          <el-icon :size="14">
                            <component :is="followTypeMap[record.type]?.icon" />
                          </el-icon>
                          {{ followTypeMap[record.type]?.label }}
                        </el-tag>
                        <span class="operator">{{ record.userName }}</span>
                      </div>
                    </div>
                  </template>
                  <div class="record-content">
                    {{ record.content }}
                  </div>
                </el-card>
              </el-timeline-item>
              <el-timeline-item v-if="followRecords.length === 0">
                <el-empty description="暂无跟进记录" />
              </el-timeline-item>
            </el-timeline>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <el-dialog
      v-model="editDialogVisible"
      title="编辑客户信息"
      width="600px"
    >
      <el-form
        ref="editFormRef"
        :model="editForm"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="姓名" prop="name">
          <el-input v-model="editForm.name" placeholder="请输入客户姓名" />
        </el-form-item>
        <el-form-item label="公司" prop="company">
          <el-input v-model="editForm.company" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="职位" prop="position">
          <el-input v-model="editForm.position" placeholder="请输入职位" />
        </el-form-item>
        <el-form-item label="电话" prop="phone">
          <el-input v-model="editForm.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="editForm.email" placeholder="请输入邮箱地址" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="editForm.status" placeholder="请选择状态" style="width: 100%;">
            <el-option
              v-for="(value, key) in statusMap"
              :key="key"
              :label="value.label"
              :value="key"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="下次提醒时间" prop="nextFollowTime">
          <el-date-picker
            v-model="editForm.nextFollowTime"
            type="datetime"
            placeholder="选择下次跟进时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
            style="width: 100%;"
            :clearable="true"
          />
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input
            v-model="editForm.remarks"
            type="textarea"
            :rows="3"
            placeholder="请输入备注信息"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEditForm">确定</el-button>
      </template>
    </el-dialog>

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
            :clearable="true"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="followDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFollowForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  statusMap, 
  followTypeMap, 
  getCustomerById,
  getFollowRecordsByCustomerId,
  updateCustomer,
  addFollowRecord
} from '../data/mockData'

const route = useRoute()
const router = useRouter()

const customerId = computed(() => route.params.id)
const customer = ref({
  id: null,
  name: '',
  company: '',
  position: '',
  phone: '',
  email: '',
  status: 'potential',
  lastFollowTime: '',
  nextFollowTime: '',
  remarks: ''
})
const followRecords = ref([])

const editDialogVisible = ref(false)
const followDialogVisible = ref(false)

const editForm = ref({})
const followForm = ref({
  type: '',
  content: '',
  nextFollowTime: ''
})

const editFormRef = ref(null)
const followFormRef = ref(null)

const formRules = {
  name: [
    { required: true, message: '请输入客户姓名', trigger: 'blur' }
  ],
  company: [
    { required: true, message: '请输入公司名称', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' }
  ]
}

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

const getFollowTypeColor = (type) => {
  const colorMap = {
    phone: 'primary',
    wechat: 'success',
    visit: 'warning',
    email: 'info'
  }
  return colorMap[type] || 'info'
}

const goBack = () => {
  router.push('/customers')
}

const handleEdit = () => {
  editForm.value = { ...customer.value }
  editDialogVisible.value = true
}

const handleAddFollow = () => {
  followForm.value = {
    type: '',
    content: '',
    nextFollowTime: ''
  }
  followDialogVisible.value = true
}

const submitEditForm = async () => {
  const valid = await editFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  updateCustomer(customerId.value, editForm.value)
  customer.value = { ...editForm.value }
  ElMessage.success('更新成功')
  editDialogVisible.value = false
}

const submitFollowForm = async () => {
  const valid = await followFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  const record = {
    type: followForm.value.type,
    content: followForm.value.content
  }
  
  const newRecord = addFollowRecord(customerId.value, record)
  followRecords.value.unshift(newRecord)
  
  if (followForm.value.nextFollowTime) {
    updateCustomer(customerId.value, {
      nextFollowTime: followForm.value.nextFollowTime
    })
    customer.value.nextFollowTime = followForm.value.nextFollowTime
  }
  
  const updatedCustomer = getCustomerById(customerId.value)
  customer.value.lastFollowTime = updatedCustomer.lastFollowTime
  
  ElMessage.success('跟进记录添加成功')
  followDialogVisible.value = false
}

onMounted(() => {
  customer.value = getCustomerById(customerId.value)
  followRecords.value = getFollowRecordsByCustomerId(customerId.value)
})
</script>

<style scoped>
.customer-detail {
  padding: 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.basic-info {
  padding: 10px;
}

.info-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar {
  background-color: #409eff;
  color: white;
  font-size: 28px;
  font-weight: bold;
}

.header-info h3 {
  margin: 0 0 8px 0;
  font-size: 20px;
  color: #303133;
}

.info-list {
  margin-top: 10px;
}

.info-item {
  display: flex;
  padding: 8px 0;
  border-bottom: 1px solid #ebeef5;
}

.info-item:last-child {
  border-bottom: none;
}

.info-item .label {
  color: #909399;
  min-width: 80px;
}

.info-item .value {
  color: #303133;
  flex: 1;
}

.info-item .value.highlight {
  color: #f56c6c;
  font-weight: bold;
}

.follow-records {
  padding: 10px;
}

.follow-records h4 {
  margin: 0 0 20px 0;
  font-size: 16px;
  color: #303133;
  border-bottom: 2px solid #409eff;
  padding-bottom: 10px;
}

.record-card {
  margin-bottom: 10px;
}

.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.record-type {
  display: flex;
  align-items: center;
  gap: 10px;
}

.operator {
  color: #909399;
  font-size: 12px;
}

.record-content {
  color: #606266;
  line-height: 1.6;
}
</style>
