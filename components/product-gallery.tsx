"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const galleryImages = [
  {
    src: "/images/jidosa-main.jpg",
    alt: "Máy hút chân không JIDOSA JD3400",
    title: "Sản phẩm chính",
  },
  {
    src: "/images/corn-vacuum.jpg",
    alt: "Hút chân không bắp ngô",
    title: "3 chế độ hút tiện lợi",
  },
  {
    src: "/images/salmon-usage.jpg",
    alt: "Sử dụng với cá hồi",
    title: "Sử dụng thực tế",
  },
  {
    src: "/images/vacuum-process.jpg",
    alt: "Quá trình hút chân không",
    title: "Quá trình hoạt động",
  },
  {
    src: "/images/packaging.jpg",
    alt: "Đóng gói sản phẩm",
    title: "Thao tác nhanh chóng",
  },
  {
    src: "/images/product-details.jpg",
    alt: "Chi tiết sản phẩm",
    title: "Chi tiết sản phẩm",
  },
]

export function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <section id="gallery" className="py-20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold">Thư Viện Hình Ảnh</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Khám phá chi tiết sản phẩm qua hình ảnh thực tế
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Image */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img
                  src={galleryImages[selectedImage].src || "/placeholder.svg"}
                  alt={galleryImages[selectedImage].alt}
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                <div className="p-4">
                  <Badge variant="secondary" className="mb-2">
                    {galleryImages[selectedImage].title}
                  </Badge>
                  <p className="text-muted-foreground">{galleryImages[selectedImage].alt}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Thumbnail Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Hình ảnh khác</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {galleryImages.map((image, index) => (
                <Card
                  key={index}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedImage === index ? "ring-2 ring-primary" : ""
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <CardContent className="p-2">
                    <img
                      src={image.src || "/placeholder.svg"}
                      alt={image.alt}
                      className="w-full h-20 lg:h-24 object-cover rounded"
                    />
                    <p className="text-xs text-muted-foreground mt-1 truncate">{image.title}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
