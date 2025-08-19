"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/hooks/use-toast"
import { Minus, Plus, Package, Gift } from "lucide-react"

const MACHINE_ORIGINAL_PRICE = 1000000
const MACHINE_SALE_PRICE = 700000
const COMBO_ORIGINAL_PRICE = 1240000
const COMBO_SALE_PRICE = 869000

const PACKAGES = {
  machine: {
    id: "machine",
    name: "Máy Hút Chân Không",
    description: "Chỉ máy hút chân không JIDOSA JD3400",
    originalPrice: MACHINE_ORIGINAL_PRICE,
    salePrice: MACHINE_SALE_PRICE,
    savings: MACHINE_ORIGINAL_PRICE - MACHINE_SALE_PRICE,
    icon: Package,
  },
  combo: {
    id: "combo",
    name: "COMBO: Máy + 1kg Túi",
    description: "Máy hút chân không + 1kg túi hút chân không (100 túi)",
    originalPrice: COMBO_ORIGINAL_PRICE,
    salePrice: COMBO_SALE_PRICE,
    savings: COMBO_ORIGINAL_PRICE - COMBO_SALE_PRICE,
    icon: Gift,
  },
}

export function ProductOrderForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [selectedPackage, setSelectedPackage] = useState("machine")
  const formRef = useRef<HTMLFormElement>(null)
  const { toast } = useToast()

  const currentPackage = PACKAGES[selectedPackage as keyof typeof PACKAGES]
  const totalAmount = currentPackage.salePrice * quantity

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const orderData = {
      full_name: formData.get("full_name") as string,
      phone: formData.get("phone") as string,
      address: formData.get("address") as string,
      quantity: quantity,
      notes: (formData.get("notes") as string) || "",
      total_amount: totalAmount,
      package_type: selectedPackage,
      package_name: currentPackage.name,
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Có lỗi xảy ra")
      }

      toast({
        title: "Đặt hàng thành công!",
        description: "Chúng tôi sẽ xác nhận đơn hàng của bạn trong 24h tới!",
        duration: 5000,
      })

      if (formRef.current) {
        formRef.current.reset()
      }
      setQuantity(1)
      setSelectedPackage("machine")
    } catch (error) {
      console.error("Order submission error:", error)
      toast({
        title: "Có lỗi xảy ra",
        description: error instanceof Error ? error.message : "Vui lòng thử lại sau.",
        variant: "destructive",
        duration: 5000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Đặt Hàng Ngay</CardTitle>
        <CardDescription>Chọn gói sản phẩm và điền thông tin để đặt hàng</CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <Label className="text-base font-semibold">Chọn gói sản phẩm</Label>
            <RadioGroup value={selectedPackage} onValueChange={setSelectedPackage}>
              {Object.values(PACKAGES).map((pkg) => {
                const Icon = pkg.icon
                return (
                  <div key={pkg.id} className="flex items-center space-x-3">
                    <RadioGroupItem value={pkg.id} id={pkg.id} />
                    <Label htmlFor={pkg.id} className="flex-1 cursor-pointer">
                      <div
                        className={`p-4 rounded-lg border-2 transition-colors ${
                          selectedPackage === pkg.id
                            ? "border-primary bg-primary/5"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <Icon className="h-6 w-6 text-primary mt-1" />
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900">{pkg.name}</div>
                            <div className="text-sm text-gray-600 mb-2">{pkg.description}</div>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm text-gray-500 line-through">
                                {formatPrice(pkg.originalPrice)}
                              </span>
                              <span className="text-lg font-bold text-red-600">{formatPrice(pkg.salePrice)}</span>
                            </div>
                            <div className="text-sm text-green-600 font-medium">
                              🚚 FREE SHIP + Tiết kiệm: {formatPrice(pkg.savings)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Label>
                  </div>
                )
              })}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="full_name">Họ và tên *</Label>
            <Input id="full_name" name="full_name" placeholder="Nhập họ và tên đầy đủ" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Số điện thoại *</Label>
            <Input id="phone" name="phone" type="tel" placeholder="Nhập số điện thoại" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Địa chỉ giao hàng *</Label>
            <Textarea
              id="address"
              name="address"
              placeholder="Nhập địa chỉ chi tiết (số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố)"
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Số lượng</Label>
            <div className="flex items-center space-x-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-lg font-semibold min-w-[3rem] text-center">{quantity}</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 10}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Ghi chú</Label>
            <Textarea id="notes" name="notes" placeholder="Ghi chú thêm về đơn hàng (tùy chọn)..." rows={2} />
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border-2 border-blue-200">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Gói đã chọn:</span>
                <span className="text-sm font-medium text-blue-600">{currentPackage.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold">Số lượng:</span>
                <span className="font-medium">{quantity}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Tổng tiền:</span>
                  <span className="text-2xl font-bold text-red-600">{formatPrice(totalAmount)}</span>
                </div>
                <div className="text-center text-sm text-green-600 font-medium mt-1">
                  🚚 Miễn phí vận chuyển toàn quốc
                </div>
              </div>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Đang xử lý..." : "Đặt hàng ngay"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
