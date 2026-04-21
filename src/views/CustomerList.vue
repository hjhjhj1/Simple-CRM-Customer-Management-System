<template>
  <div class="customer-list">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <h2>客户列表</h2>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>
            添加客户
          </el-button>
        </div>
      </template>

      <div class="search-filter">
        <el-input
          v-model="searchText"
          placeholder="搜索姓名/公司/电话"
          prefix-icon="Search"
          clearable
          style="width: 300px; margin-right: 20px;"
        />
        <el-select
          v-model="statusFilter"
          placeholder="筛选状态"
          clearable
          style="width: 150px;"
        >
          <el-option
            v-for="(value, key) in statusMap"
            :key="key"
            :label="value.label"
            :value="key"
          />
        </el-select>
      </div>

      <el-table
        :data="filteredCustomers"
        style="width: 100%; margin-top: 20px;"
        v-loading="loading"
      >
        <el-table-column prop="name" label="姓名" width="120">
          <template #default="scope">
            <el-link type="primary" @click="handleView(scope.row.id)">
              {{ scope.row.name }}
            </el-link>
          </template>
        </el-table-column>
        <el-table-column prop="company" label="公司" min-width="150" />
        <el-table-column prop="position" label="职位" width="120" />
        <el-table-column prop="phone" label="电话" width="140" />
        <el-table-column prop="lastFollowTime" label="最近跟进时间" width="160" />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)" effect="dark">
              {{ statusMap[scope.row.status].label }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="scope">
            <el-button type="primary" text @click="handleView(scope.row.id)">
              详情
            </el-button>
            <el-button type="primary" text @click="handleEdit(scope.row)">
              编辑
            </el-button>
            <el-button type="primary" text @click="handleAddFollow(scope.row)">
              跟进
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
    >
      <el-form
        ref="customerFormRef"
        :model="currentCustomer"
        :rules="formRules"
        label-width="100px"
      >
        <el-form-item label="姓名" prop="name">
          <el-input v-model="currentCustomer.name" placeholder="请输入客户姓名" />
        </el-form-item>
        <el-form-item label="公司" prop="company">
          <el-input v-model="currentCustomer.company" placeholder="请输入公司名称" />
        </el-form-item>
        <el-form-item label="职位" prop="position">
          <el-input v-model="currentCustomer.position" placeholder="请输入职位" />
        </el-form-item>
        <el-form-item label="电话" prop="phone">
          <el-input v-model="currentCustomer.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="currentCustomer.email" placeholder="请输入邮箱地址" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="currentCustomer.status" placeholder="请选择状态" style="width: 100%;">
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
            v-model="currentCustomer.nextFollowTime"
            type="datetime"
            placeholder="选择下次跟进时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
            style="width: 100%;"
          />
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input
            v-model="currentCustomer.remarks"
            type="textarea"
            :rows="3"
            placeholder="请输入备注信息"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { 
  statusMap, 
  followTypeMap, 
  getFilteredCustomers,
  updateCustomer,
  addFollowRecord
} from '../data/mockData'

const router = useRouter()
const loading = ref(false)
const searchText = ref('')
const statusFilter = ref('')
const dialogVisible = ref(false)
const followDialogVisible = ref(false)
const isEdit = ref(false)
const dialogTitle = computed(() => isEdit.value ? '编辑客户' : '添加客户')

const currentCustomer = ref({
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

const followForm = ref({
  type: '',
  content: '',
  nextFollowTime: ''
})

const currentFollowCustomer = ref(null)

const customerFormRef = ref(null)
const followFormRef = ref(null)

const filteredCustomers = computed(() => {
  return getFilteredCustomers(searchText.value, statusFilter.value)
})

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

const handleView = (id) => {
  router.push(`/customers/${id}`)
}

const handleAdd = () => {
  isEdit.value = false
  currentCustomer.value = {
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
  }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  currentCustomer.value = { ...row }
  dialogVisible.value = true
}

const handleAddFollow = (row) => {
  currentFollowCustomer.value = row
  followForm.value = {
    type: '',
    content: '',
    nextFollowTime: ''
  }
  followDialogVisible.value = true
}

const submitForm = async () => {
  const valid = await customerFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  if (isEdit.value) {
    updateCustomer(currentCustomer.value.id, currentCustomer.value)
    ElMessage.success('更新成功')
  } else {
    ElMessage.success('添加成功')
  }
  
  dialogVisible.value = false
}

const submitFollowForm = async () => {
  const valid = await followFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  const customerId = currentFollowCustomer.value.id
  const record = {
    type: followForm.value.type,
    content: followForm.value.content
  }
  
  addFollowRecord(customerId, record)
  
  if (followForm.value.nextFollowTime) {
    updateCustomer(customerId, {
      nextFollowTime: followForm.value.nextFollowTime
    })
  }
  
  ElMessage.success('跟进记录添加成功')
  followDialogVisible.value = false
}
</script>

<style scoped>
.customer-list {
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

.search-filter {
  display: flex;
  align-items: center;
}
</style>
