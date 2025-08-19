import { type NextRequest, NextResponse } from "next/server"
import { supabase, type Order } from "@/lib/supabase/client"

export async function POST(request: NextRequest) {
  try {
    if (!supabase) {
      return NextResponse.json({ error: "Database không khả dụng. Vui lòng liên hệ quản trị viên." }, { status: 503 })
    }

    const orderData: Omit<Order, "id" | "created_at" | "updated_at"> = await request.json()

    console.log("[v0] Received order data:", orderData)

    // Validate required fields
    if (!orderData.full_name || !orderData.phone || !orderData.address || !orderData.quantity) {
      return NextResponse.json({ error: "Vui lòng điền đầy đủ thông tin bắt buộc" }, { status: 400 })
    }

    // Validate quantity
    if (orderData.quantity < 1 || orderData.quantity > 10) {
      return NextResponse.json({ error: "Số lượng phải từ 1 đến 10" }, { status: 400 })
    }

    const orderWithDefaults = {
      ...orderData,
      status: "pending",
    }

    console.log("[v0] Inserting order with data:", orderWithDefaults)

    // Insert order into Supabase
    const { data, error } = await supabase.from("orders").insert([orderWithDefaults]).select().single()

    if (error) {
      console.error("[v0] Supabase error details:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      })
      return NextResponse.json({ error: "Không thể lưu đơn hàng. Vui lòng thử lại." }, { status: 500 })
    }

    console.log("[v0] Order created successfully:", data)

    return NextResponse.json({
      success: true,
      message: "Đặt hàng thành công! Chúng tôi sẽ xác nhận đơn hàng của bạn trong 24h tới!",
      order: data,
    })
  } catch (error) {
    console.error("[v0] Order API error:", error)
    return NextResponse.json({ error: "Có lỗi xảy ra khi xử lý đơn hàng" }, { status: 500 })
  }
}

export async function GET() {
  try {
    if (!supabase) {
      return NextResponse.json({ error: "Database không khả dụng" }, { status: 503 })
    }

    const { data: orders, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ error: "Không thể lấy danh sách đơn hàng" }, { status: 500 })
    }

    return NextResponse.json({ orders })
  } catch (error) {
    console.error("Orders GET API error:", error)
    return NextResponse.json({ error: "Có lỗi xảy ra" }, { status: 500 })
  }
}
