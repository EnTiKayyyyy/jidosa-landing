import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const specifications = [
  { label: "Thương hiệu", value: "JIDOSA" },
  { label: "Model", value: "JD3400" },
  { label: "Điện áp sử dụng", value: "220V" },
  { label: "Công suất", value: "100W" },
  { label: "Tần số", value: "50Hz ~ 60Hz" },
  { label: "Thời gian hàn túi", value: "6 ~ 15s" },
  { label: "Thời gian hút và hàn túi", value: "10 ~ 20s" },
  { label: "Lực hút", value: "40Kpa ~ 60Kpa" },
  { label: "Trọng lượng", value: "1.2kg" },
  { label: "Màu sắc", value: "Be" },
  { label: "Kích thước đóng gói", value: "400x150x70mm" },
]

const features = [
  "Lực hút mạnh mẽ, 3 Chế độ hút tiện lợi",
  "Chế độ hàn độc lập",
  "Nút bấm cơ siêu bền",
  "Vòng Silicon giữ cho túi chắc chắn",
  "Băng Teflon kiểm soát nhiệt độ tránh quá nhiệt",
  "Khóa đóng/mở giữ túi chắc chắn, đảm bảo an toàn",
]

export function TechnicalSpecs() {
  return (
    <section id="specifications" className="py-20 bg-accent">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">Thông Số Kỹ Thuật</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Chi tiết đầy đủ về sản phẩm JIDOSA JD3400</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Specifications Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Thông Số Kỹ Thuật
                <Badge variant="secondary">JD3400</Badge>
              </CardTitle>
              <CardDescription>Thông tin chi tiết về máy hút chân không JIDOSA JD3400</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {specifications.map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-border/50 last:border-0"
                  >
                    <span className="font-medium text-muted-foreground">{spec.label}:</span>
                    <span className="font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Features List */}
          <Card>
            <CardHeader>
              <CardTitle>Tính Năng Nổi Bật</CardTitle>
              <CardDescription>Những ưu điểm vượt trội của JIDOSA JD3400</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <img
                  src="/images/specifications.jpg"
                  alt="Thông tin sản phẩm chi tiết"
                  className="w-full h-auto rounded-lg shadow-md"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
