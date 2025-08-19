import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Star, Shield, Clock, Zap } from "lucide-react"
import { ProductGallery } from "@/components/product-gallery"
import { TechnicalSpecs } from "@/components/technical-specs"
import { ProductOrderForm } from "@/components/product-order-form"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary">JIDOSA</div>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#benefits" className="text-sm font-medium hover:text-primary transition-colors">
              Lợi ích
            </a>
            <a href="#specifications" className="text-sm font-medium hover:text-primary transition-colors">
              Thông số
            </a>
            <a href="#gallery" className="text-sm font-medium hover:text-primary transition-colors">
              Hình ảnh
            </a>
            <a href="#order" className="text-sm font-medium hover:text-primary transition-colors">
              Đặt hàng
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="text-sm">
                  Thương hiệu JIDOSA
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                  Máy Hút Chân Không
                  <span className="text-primary block">JIDOSA JD3400</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Bảo quản thực phẩm tươi ngon lâu hơn với công nghệ hút chân không hiện đại. Lực hút mạnh mẽ, 3 chế độ
                  tiện lợi.
                </p>
                <div className="space-y-4">
                  {/* Single Machine Package */}
                  <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border-2 border-orange-200">
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-gray-800">📦 Máy Hút Chân Không</h3>
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl text-gray-500 line-through">1.000.000₫</span>
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">GIẢM 30%</span>
                      </div>
                      <div className="text-4xl font-bold text-red-600">700.000₫</div>
                      <div className="text-lg text-green-600 font-semibold">🚚 FREE SHIP + Tiết kiệm: 300.000₫</div>
                    </div>
                  </div>

                  {/* Combo Package */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-blue-200">
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-gray-800">🎁 COMBO: Máy + 1kg Túi Hút Chân Không</h3>
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl text-gray-500 line-through">1.240.000₫</span>
                        <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                          SIÊU TIẾT KIỆM
                        </span>
                      </div>
                      <div className="text-4xl font-bold text-purple-600">869.000₫</div>
                      <div className="text-lg text-green-600 font-semibold">🚚 FREE SHIP + Tiết kiệm: 371.000₫</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8" asChild>
                  <a href="#order">Đặt hàng ngay</a>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  Xem chi tiết
                </Button>
              </div>
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">4.8/5 đánh giá</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/jidosa-main.jpg"
                alt="Máy hút chân không JIDOSA JD3400"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-accent">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">Tại Sao Chọn JIDOSA JD3400?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Những tính năng vượt trội giúp bảo quản thực phẩm hiệu quả nhất
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Lực Hút Mạnh Mẽ</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Lực hút 40-60Kpa, loại bỏ hoàn toàn không khí, bảo quản tối ưu</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>3 Chế Độ Tiện Lợi</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Hút khô, hút ướt, hút với phụ kiện - phù hợp mọi loại thực phẩm</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Chất Lượng Cao</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Vòng silicon chắc chắn, băng Teflon kiểm soát nhiệt độ tránh quá nhiệt
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <CheckCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Dễ Sử Dụng</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Nút bấm cơ siêu bền, thiết kế thông minh, vận hành đơn giản</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Features with Images */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <img
                src="/images/meat-comparison.jpg"
                alt="So sánh thịt trước và sau khi hút chân không"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold">Bảo Quản Hiệu Quả Vượt Trội</h3>
              <p className="text-lg text-muted-foreground">
                Thời gian bảo quản lâu, không bị vi khuẩn xâm nhập, giữ nguyên hương vị, tươi ngon hơn.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span>Thời gian bảo quản gấp 3-5 lần</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span>Giữ nguyên hương vị và dinh dưỡng</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                  <span>Ngăn ngừa vi khuẩn và ôi thiu</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6 lg:order-2">
              <h3 className="text-3xl font-bold">Thiết Kế Thông Minh</h3>
              <p className="text-lg text-muted-foreground">
                Kép túi thông minh, túi không bị trượt hàn ổn định và dễ dàng.
              </p>
              <img
                src="/images/smart-bag.jpg"
                alt="Kép túi thông minh"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
            <div className="lg:order-1">
              <img
                src="/images/features.jpg"
                alt="Đặc điểm nổi bật máy hút chân không"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vacuum Bags Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">Túi Hút Chân Không JIDOSA</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Túi chuyên dụng chất lượng cao, đảm bảo hiệu quả hút chân không tối ưu
            </p>
          </div>

          {/* Bag Features Grid */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <img
                src="/images/vacuum-bag-features.jpg"
                alt="Tính năng túi hút chân không JIDOSA"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold">5 Tính Năng Vượt Trội</h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-bold">🌱</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800">Tươi ngon</h4>
                    <p className="text-green-600 text-sm">Giữ thực phẩm tươi ngon lâu hơn</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-bold">🛡️</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-800">Chống ẩm & Kháng khuẩn</h4>
                    <p className="text-blue-600 text-sm">Bảo vệ khỏi vi khuẩn và độ ẩm</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 font-bold">💪</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-800">Dinh dưỡng & Chống bụi</h4>
                    <p className="text-orange-600 text-sm">Giữ nguyên dinh dưỡng, chống bụi bẩn</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bag Material and Applications */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center">
              <CardHeader>
                <img
                  src="/images/vacuum-bag-material.jpg"
                  alt="Chất liệu túi một mặt nhám một mặt trơn"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle>Chất Liệu Cao Cấp</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Một mặt nhám, một mặt trơn - dễ dàng quan sát thực phẩm</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <img
                  src="/images/vacuum-bag-applications.jpg"
                  alt="Ứng dụng túi hút chân không"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle>Đa Dạng Ứng Dụng</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Túi nhám PE, PA cao cấp - dài, bền, an toàn cho mọi loại thực phẩm
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <img
                  src="/images/vacuum-bag-flexibility.jpg"
                  alt="Túi dẻo dai bền bỉ"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <CardTitle>Dẻo Dai Bền Bỉ</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Sản xuất từ nhựa PA-PE, dẻo, dai, bền - chịu nhiệt tốt</p>
              </CardContent>
            </Card>
          </div>

          {/* Bag Specifications */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <img
                  src="/images/vacuum-bag-package.jpg"
                  alt="Gói túi hút chân không JIDOSA"
                  className="w-full h-auto rounded-xl"
                />
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">Thông Số Túi Hút Chân Không</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Kích thước:</span>
                    <span className="text-primary font-bold">20 x 25cm</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Chất liệu:</span>
                    <span className="text-primary font-bold">PA + PE</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Độ dày:</span>
                    <span className="text-primary font-bold">0.12mm</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Số lượng:</span>
                    <span className="text-primary font-bold">100 túi/kg</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                    <span className="font-medium">Đặc điểm:</span>
                    <span className="text-green-600 font-bold">An toàn thực phẩm</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <TechnicalSpecs />

      {/* Product Gallery */}
      <ProductGallery />

      {/* Order Form */}
      <section id="order" className="py-20 bg-accent">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold">Đặt Hàng Ngay</h2>
              <p className="text-xl text-muted-foreground">
                Đặt hàng máy hút chân không JIDOSA JD3400 với giá ưu đãi đặc biệt
              </p>
            </div>
            <ProductOrderForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="text-2xl font-bold text-primary">JIDOSA</div>
              <p className="text-muted-foreground">
                Thương hiệu máy hút chân không chất lượng cao, bảo quản thực phẩm hiệu quả.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Sản phẩm</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Máy hút chân không</li>
                <li>Túi hút chân không</li>
                <li>Phụ kiện</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Hỗ trợ</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Hướng dẫn sử dụng</li>
                <li>Bảo hành</li>
                <li>Liên hệ</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold">Liên hệ</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Email: info@jidosa.com</li>
                <li>Hotline: (+84)335 777 826</li>
                <li>Website: jidosa.com</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
            <p>&copy; 2024 JIDOSA. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
