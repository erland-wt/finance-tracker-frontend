const BASE_URL = 'https://finance-tracker-api-acye.onrender.com/api/v1'

type ApiErrorResponse = {
  message?: string
}

type DashboardResponse = {
  message: string
  data: {
    totalIncome: number
    totalExpense: number
    balance: number
    cashflow: Array<{
      month: string
      income: number
      expense: number
    }>
  }
}

type PredictionResponse = {
  message: string
  data: {
    averageIncome: number
    averageExpense: number
    healthStatus: string
    insightMessage: string
    colorCode: 'green' | 'yellow' | 'red' | 'gray'
  } | null
}

type Category = {
  id: string
  name: string
  type: string
}

type Transaction = {
  id: string
  amount: number
  type: string
  note?: string | null
  date: string
  categoryId: string
  category: Category
}

type TransactionsResponse = {
  message: string
  data: Transaction[]
}

type CategoriesResponse = {
  message: string
  data: Category[]
}

type TransactionPayload = {
  amount: number
  categoryId: string
  date: string
  note?: string
}

type LoginPayload = {
  email: string
  password: string
  remember: boolean
}

type LoginResponse = {
  message: string
  data: {
    token: string
    user: {
      id: string
      name: string
      email: string
      avatarURL?: string | null
    }
  }
}

type RegisterPayload = {
  name: string
  email: string
  password: string
}

type RegisterResponse = {
  message: string
  data: {
    id: string
    name: string
    email: string
  }
}

type CategoryType = 'EXPENSE' | 'INCOME'

type CreateCategoryPayload = {
  name: string
  type: CategoryType
}

type CreateCategoryResponse = {
  message: string
  data: {
    id: string
    name: string
    type: string
  }
}

type UpdateTransactionResponse = {
  message: string
  data: {
    id: string
    amount: number
    type: string
    note?: string | null
    date: string
    categoryId: string
  }
}

// REGISTER
export const registerApi = async (payload: RegisterPayload): Promise<RegisterResponse> => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = (await res.json()) as RegisterResponse | ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Register failed')
  }

  return data as RegisterResponse
}

// LOGIN
export const loginApi = async (payload: LoginPayload): Promise<LoginResponse> => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })

  const data = (await res.json()) as LoginResponse | ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Login failed')
  }

  return data as LoginResponse
}

export const getDashboard = async (): Promise<DashboardResponse> => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/dashboard`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = (await res.json()) as DashboardResponse | ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch dashboard')
  }

  return data as DashboardResponse
}

export const getPrediction = async (): Promise<PredictionResponse> => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/prediction`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = (await res.json()) as PredictionResponse | ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch prediction')
  }

  return data as PredictionResponse
}

export const getTransactions = async (): Promise<TransactionsResponse> => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/transactions`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = (await res.json()) as TransactionsResponse | ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch transactions')
  }

  return data as TransactionsResponse
}

// CREATE TRANSACTION
export const createTransaction = async (payload: TransactionPayload) => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/transactions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  })

  const data = (await res.json()) as ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Failed to create transaction')
  }

  return data
}

export const updateTransaction = async (
  id: string,
  payload: TransactionPayload
): Promise<UpdateTransactionResponse> => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/transactions/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  })

  const data = (await res.json()) as UpdateTransactionResponse | ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Failed to update transaction')
  }

  return data as UpdateTransactionResponse
}

// DELETE TRANSACTION
export const deleteTransaction = async (id: string) => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/transactions/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = (await res.json()) as ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Failed to delete transaction')
  }

  return data
}

// GET CATEGORIES
export const getCategories = async (): Promise<CategoriesResponse> => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/categories`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = (await res.json()) as CategoriesResponse | ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch categories')
  }

  return data as CategoriesResponse
}

// CREATE CATEGORY
export const createCategory = async (
  payload: CreateCategoryPayload
): Promise<CreateCategoryResponse> => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/categories`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  })

  const data = (await res.json()) as CreateCategoryResponse | ApiErrorResponse

  if (!res.ok) {
    throw new Error(data.message || 'Failed to create category')
  }

  return data as CreateCategoryResponse
}

// UPDATE CATEGORY
export const updateCategory = async (
  id: string,
  payload: { name: string }
) => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/categories/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || 'Failed to update category')
  }

  return data
}

// DELETE CATEGORY
export const deleteCategory = async (id: string) => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/categories/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || 'Failed to delete category')
  }

  return data
}

// UPDATE PROFILE
export const updateProfile = async (payload: FormData) => {
  const token = localStorage.getItem('token')

  const res = await fetch(`${BASE_URL}/users/profile`, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: payload,
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || 'Failed to update profile')
  }

  return data
}