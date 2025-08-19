import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json({ error: "Tên và email là bắt buộc" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Email không hợp lệ" }, { status: 400 })
    }

    // Create email content
    const emailContent = `
Đăng ký sản phẩm JIDOSA JD3400 mới

Thông tin khách hàng:
- Họ tên: ${name}
- Email: ${email}
- Số điện thoại: ${phone || "Không cung cấp"}
- Ghi chú: ${message || "Không có"}

Thời gian đăng ký: ${new Date().toLocaleString("vi-VN")}
    `

    // In a real application, you would send this email using a service like:
    // - Resend
    // - SendGrid
    // - Nodemailer with SMTP
    // - AWS SES

    // For now, we'll log it and simulate success
    console.log("Email to be sent:", emailContent)

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // You can also save to database here if needed

    return NextResponse.json(
      {
        success: true,
        message: "Đăng ký thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Có lỗi xảy ra, vui lòng thử lại sau" }, { status: 500 })
  }
}
