import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

const API_URL = "/api/orders"

export const fetchOrders = createAsyncThunk("orders/fetchOrders", async () => {
  const response = await axios.get(API_URL)
  return response.data
})

export const createOrder = createAsyncThunk("orders/createOrder", async (orderData) => {
  const response = await axios.post(API_URL, orderData)
  return response.data
})

export const updateOrderStatus = createAsyncThunk("orders/updateOrderStatus", async ({ orderId, status }) => {
  const response = await axios.put(`${API_URL}/${orderId}`, { status })
  return response.data
})

const ordersSlice = createSlice({
  name: "orders",
  initialState: {
    items: [],
    loading: false,
    error: null,
    successMessage: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(createOrder.pending, (state) => {
        state.loading = true
        state.error = null
        state.successMessage = null
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
        state.successMessage = "Order placed successfully!"
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex((order) => order._id === action.payload._id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
  },
})

export default ordersSlice.reducer
