"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Settings, Save, Eye, ArrowLeft, Package, DollarSign } from "lucide-react"
import Link from "next/link"
import type { Order } from "@/lib/supabase/client"

// Initial product data (in a real app, this would come from a database)
const initialProductData = {
  name: "Máy Hút Chân Không JIDOSA JD3400",
  brand: "JIDOSA",
  model: "JD3400",
  description:
    "Bảo quản thực phẩm tươi ngon lâu hơn với công nghệ hút chân không hiện đại. Lực hút mạnh mẽ, 3 chế độ tiện lợi.",
  pricing: {
    originalPrice: 1000000,
    discountPercent: 30,
    salePrice: 700000,
  },
  specifications: {
    voltage: "220V",
    power: "100W",
    frequency: "50Hz ~ 60Hz",
    sealTime: "6 ~ 15s",
    vacuumSealTime: "10 ~ 20s",
    suctionPower: "40Kpa ~ 60Kpa",
    weight: "1.2kg",
    color: "Be",
    packageSize: "400x150x70mm",
  },
  features: [
    "Lực hút mạnh mẽ, 3 Chế độ hút tiện lợi",
    "Chế độ hàn độc lập",
    "Nút bấm cơ siêu bền",
    "Vòng Silicon giữ cho túi chắc chắn",
    "Băng Teflon kiểm soát nhiệt độ tránh quá nhiệt",
    "Khóa đóng/mở giữ túi chắc chắn, đảm bảo an toàn",
  ],
  benefits: [
    {
      title: "Lực Hút Mạnh Mẽ",
      description: "Lực hút 40-60Kpa, loại bỏ hoàn toàn không khí, bảo quản tối ưu",
    },
    {
      title: "3 Chế Độ Tiện Lợi",
      description: "Hút khô, hút ướt, hút với phụ kiện - phù hợp mọi loại thực phẩm",
    },
    {
      title: "Chất Lượng Cao",
      description: "Vòng silicon chắc chắn, băng Teflon kiểm soát nhiệt độ tránh quá nhiệt",
    },
    {
      title: "Dễ Sử Dụng",
      description: "Nút bấm cơ siêu bền, thiết kế thông minh, vận hành đơn giản",
    },
  ],
}

export default function AdminPage() {
  const [productData, setProductData] = useState(initialProductData)
  const [isSaving, setIsSaving] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoadingOrders, setIsLoadingOrders] = useState(false)
  const { toast } = useToast()

  const fetchOrders = async () => {
    setIsLoadingOrders(true)
    try {
      const response = await fetch("/api/orders")
      const result = await response.json()

      if (response.ok) {
        setOrders(result.orders || [])
      } else {
        throw new Error(result.error || "Không thể tải danh sách đơn hàng")
      }
    } catch (error) {
      toast({
        title: "Lỗi tải đơn hàng",
        description: error instanceof Error ? error.message : "Có lỗi xảy ra",
        variant: "destructive",
      })
    } finally {
      setIsLoadingOrders(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("vi-VN")
  }

  const handleSave = async (section: string) => {
    setIsSaving(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Đã lưu thành công!",
        description: `Thông tin ${section} đã được cập nhật.`,
      })
    } catch (error) {
      toast({
        title: "Có lỗi xảy ra",
        description: "Không thể lưu thông tin, vui lòng thử lại.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const updateProductData = (path: string, value: any) => {
    setProductData((prev) => {
      const newData = { ...prev }
      const keys = path.split(".")
      let current = newData as any

      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]]
      }
      current[keys[keys.length - 1]] = value

      return newData
    })
  }

  const updatePricing = (field: string, value: number) => {
    setProductData((prev) => {
      const newPricing = { ...prev.pricing }

      if (field === "originalPrice") {
        newPricing.originalPrice = value
        newPricing.salePrice = value * (1 - newPricing.discountPercent / 100)
      } else if (field === "discountPercent") {
        newPricing.discountPercent = value
        newPricing.salePrice = newPricing.originalPrice * (1 - value / 100)
      } else if (field === "salePrice") {
        newPricing.salePrice = value
      }

      return { ...prev, pricing: newPricing }
    })
  }

  const addFeature = () => {
    setProductData((prev) => ({
      ...prev,
      features: [...prev.features, ""],
    }))
  }

  const removeFeature = (index: number) => {
    setProductData((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }))
  }

  const addBenefit = () => {
    setProductData((prev) => ({
      ...prev,
      benefits: [...prev.benefits, { title: "", description: "" }],
    }))
  }

  const removeBenefit = (index: number) => {
    setProductData((prev) => ({
      ...prev,
      benefits: prev.benefits.filter((_, i) => i !== index),
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại trang chủ</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center space-x-2">
              <Settings className="h-5 w-5 text-primary" />
              <h1 className="text-xl font-semibold">Quản Trị Website</h1>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Link href="/" target="_blank">
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Xem trang web
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="orders">Đơn hàng</TabsTrigger>
            <TabsTrigger value="pricing">Giá bán</TabsTrigger>
            <TabsTrigger value="product">Sản phẩm</TabsTrigger>
            <TabsTrigger value="specifications">Thông số</TabsTrigger>
            <TabsTrigger value="features">Tính năng</TabsTrigger>
            <TabsTrigger value="benefits">Lợi ích</TabsTrigger>
            <TabsTrigger value="settings">Cài đặt</TabsTrigger>
          </TabsList>

          {/* Orders Management Tab */}
          <TabsContent value="orders" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Package className="h-5 w-5" />
                      <span>Quản Lý Đơn Hàng</span>
                    </CardTitle>
                    <CardDescription>Xem và quản lý các đơn hàng từ khách hàng</CardDescription>
                  </div>
                  <Button onClick={fetchOrders} disabled={isLoadingOrders}>
                    {isLoadingOrders ? "Đang tải..." : "Làm mới"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {isLoadingOrders ? (
                  <div className="text-center py-8">Đang tải đơn hàng...</div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">Chưa có đơn hàng nào</div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <Card key={order.id} className="p-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">#{order.id?.slice(-8)}</Badge>
                              <Badge variant={order.status === "pending" ? "secondary" : "default"}>
                                {order.status === "pending" ? "Chờ xử lý" : order.status}
                              </Badge>
                            </div>
                            <div>
                              <strong>Khách hàng:</strong> {order.full_name}
                            </div>
                            <div>
                              <strong>Số điện thoại:</strong> {order.phone}
                            </div>
                            <div>
                              <strong>Địa chỉ:</strong> {order.address}
                            </div>
                            {order.notes && (
                              <div>
                                <strong>Ghi chú:</strong> {order.notes}
                              </div>
                            )}
                          </div>
                          <div className="space-y-2">
                            <div>
                              <strong>Số lượng:</strong> {order.quantity}
                            </div>
                            <div>
                              <strong>Tổng tiền:</strong> {formatPrice(order.total_amount)}
                            </div>
                            <div>
                              <strong>Thời gian:</strong> {order.created_at && formatDate(order.created_at)}
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pricing Management Tab */}
          <TabsContent value="pricing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="h-5 w-5" />
                  <span>Quản Lý Giá Bán</span>
                </CardTitle>
                <CardDescription>Cập nhật giá bán và khuyến mãi sản phẩm</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="originalPrice">Giá gốc (VNĐ)</Label>
                    <Input
                      id="originalPrice"
                      type="number"
                      value={productData.pricing.originalPrice}
                      onChange={(e) => updatePricing("originalPrice", Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="discountPercent">Giảm giá (%)</Label>
                    <Input
                      id="discountPercent"
                      type="number"
                      min="0"
                      max="100"
                      value={productData.pricing.discountPercent}
                      onChange={(e) => updatePricing("discountPercent", Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="salePrice">Giá bán (VNĐ)</Label>
                    <Input
                      id="salePrice"
                      type="number"
                      value={productData.pricing.salePrice}
                      onChange={(e) => updatePricing("salePrice", Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border-2 border-orange-200">
                  <h4 className="font-semibold mb-3">Xem trước giá hiển thị:</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl text-gray-500 line-through">
                        {formatPrice(productData.pricing.originalPrice)}
                      </span>
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        GIẢM {productData.pricing.discountPercent}%
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-red-600">{formatPrice(productData.pricing.salePrice)}</div>
                    <div className="text-lg text-green-600 font-semibold">
                      ⚡ Tiết kiệm: {formatPrice(productData.pricing.originalPrice - productData.pricing.salePrice)}
                    </div>
                  </div>
                </div>

                <Button onClick={() => handleSave("giá bán")} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Đang lưu..." : "Lưu giá bán"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Product Information */}
          <TabsContent value="product" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Thông Tin Sản Phẩm</CardTitle>
                <CardDescription>Chỉnh sửa thông tin cơ bản của sản phẩm</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="productName">Tên sản phẩm</Label>
                    <Input
                      id="productName"
                      value={productData.name}
                      onChange={(e) => updateProductData("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brand">Thương hiệu</Label>
                    <Input
                      id="brand"
                      value={productData.brand}
                      onChange={(e) => updateProductData("brand", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model">Model</Label>
                    <Input
                      id="model"
                      value={productData.model}
                      onChange={(e) => updateProductData("model", e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Mô tả sản phẩm</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    value={productData.description}
                    onChange={(e) => updateProductData("description", e.target.value)}
                  />
                </div>
                <Button onClick={() => handleSave("sản phẩm")} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Đang lưu..." : "Lưu thông tin"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Specifications */}
          <TabsContent value="specifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Thông Số Kỹ Thuật</CardTitle>
                <CardDescription>Chỉnh sửa các thông số kỹ thuật của sản phẩm</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="voltage">Điện áp sử dụng</Label>
                    <Input
                      id="voltage"
                      value={productData.specifications.voltage}
                      onChange={(e) => updateProductData("specifications.voltage", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="power">Công suất</Label>
                    <Input
                      id="power"
                      value={productData.specifications.power}
                      onChange={(e) => updateProductData("specifications.power", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Tần số</Label>
                    <Input
                      id="frequency"
                      value={productData.specifications.frequency}
                      onChange={(e) => updateProductData("specifications.frequency", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sealTime">Thời gian hàn túi</Label>
                    <Input
                      id="sealTime"
                      value={productData.specifications.sealTime}
                      onChange={(e) => updateProductData("specifications.sealTime", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vacuumSealTime">Thời gian hút và hàn túi</Label>
                    <Input
                      id="vacuumSealTime"
                      value={productData.specifications.vacuumSealTime}
                      onChange={(e) => updateProductData("specifications.vacuumSealTime", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="suctionPower">Lực hút</Label>
                    <Input
                      id="suctionPower"
                      value={productData.specifications.suctionPower}
                      onChange={(e) => updateProductData("specifications.suctionPower", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">Trọng lượng</Label>
                    <Input
                      id="weight"
                      value={productData.specifications.weight}
                      onChange={(e) => updateProductData("specifications.weight", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color">Màu sắc</Label>
                    <Input
                      id="color"
                      value={productData.specifications.color}
                      onChange={(e) => updateProductData("specifications.color", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="packageSize">Kích thước đóng gói</Label>
                    <Input
                      id="packageSize"
                      value={productData.specifications.packageSize}
                      onChange={(e) => updateProductData("specifications.packageSize", e.target.value)}
                    />
                  </div>
                </div>
                <Button onClick={() => handleSave("thông số kỹ thuật")} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Đang lưu..." : "Lưu thông số"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Features */}
          <TabsContent value="features" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tính Năng Nổi Bật</CardTitle>
                <CardDescription>Quản lý danh sách tính năng của sản phẩm</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {productData.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Input
                      value={feature}
                      onChange={(e) => {
                        const newFeatures = [...productData.features]
                        newFeatures[index] = e.target.value
                        updateProductData("features", newFeatures)
                      }}
                      placeholder="Nhập tính năng..."
                    />
                    <Button variant="outline" size="sm" onClick={() => removeFeature(index)}>
                      Xóa
                    </Button>
                  </div>
                ))}
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={addFeature}>
                    Thêm tính năng
                  </Button>
                  <Button onClick={() => handleSave("tính năng")} disabled={isSaving}>
                    <Save className="h-4 w-4 mr-2" />
                    {isSaving ? "Đang lưu..." : "Lưu tính năng"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Benefits */}
          <TabsContent value="benefits" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Lợi Ích Sản Phẩm</CardTitle>
                <CardDescription>Quản lý các lợi ích chính của sản phẩm</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {productData.benefits.map((benefit, index) => (
                  <Card key={index} className="p-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary">Lợi ích {index + 1}</Badge>
                        <Button variant="outline" size="sm" onClick={() => removeBenefit(index)}>
                          Xóa
                        </Button>
                      </div>
                      <div className="space-y-2">
                        <Label>Tiêu đề</Label>
                        <Input
                          value={benefit.title}
                          onChange={(e) => {
                            const newBenefits = [...productData.benefits]
                            newBenefits[index].title = e.target.value
                            updateProductData("benefits", newBenefits)
                          }}
                          placeholder="Nhập tiêu đề lợi ích..."
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Mô tả</Label>
                        <Textarea
                          value={benefit.description}
                          onChange={(e) => {
                            const newBenefits = [...productData.benefits]
                            newBenefits[index].description = e.target.value
                            updateProductData("benefits", newBenefits)
                          }}
                          placeholder="Nhập mô tả lợi ích..."
                          rows={3}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
                <div className="flex space-x-2">
                  <Button variant="outline" onClick={addBenefit}>
                    Thêm lợi ích
                  </Button>
                  <Button onClick={() => handleSave("lợi ích")} disabled={isSaving}>
                    <Save className="h-4 w-4 mr-2" />
                    {isSaving ? "Đang lưu..." : "Lưu lợi ích"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Cài Đặt Email</CardTitle>
                <CardDescription>Cấu hình email nhận thông tin đăng ký</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="adminEmail">Email quản trị</Label>
                  <Input id="adminEmail" type="email" placeholder="admin@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emailSubject">Tiêu đề email</Label>
                  <Input id="emailSubject" placeholder="Đăng ký sản phẩm JIDOSA JD3400 mới" />
                </div>
                <Button onClick={() => handleSave("cài đặt email")} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Đang lưu..." : "Lưu cài đặt"}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cài Đặt Khác</CardTitle>
                <CardDescription>Các cài đặt bổ sung cho website</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="siteTitle">Tiêu đề website</Label>
                  <Input id="siteTitle" placeholder="JIDOSA - Máy hút chân không chất lượng cao" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="siteDescription">Mô tả website</Label>
                  <Textarea
                    id="siteDescription"
                    placeholder="Thương hiệu máy hút chân không JIDOSA chất lượng cao..."
                    rows={3}
                  />
                </div>
                <Button onClick={() => handleSave("cài đặt website")} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Đang lưu..." : "Lưu cài đặt"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
