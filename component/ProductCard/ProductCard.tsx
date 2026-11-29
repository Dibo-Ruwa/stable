"use client";
import { FC } from "react";
import { HiShoppingBag } from "react-icons/hi2";
import {
  CartBtn,
  CartOverlay,
  Container,
  ImageContainer,
  ProductInfo,
  ProductName,
  ProductPrice,
  ProductImage,
  PrepTime,
} from "./productCard.styles";
import useCartStore from "@/store/useCart.store";

import { toast } from "react-hot-toast";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Product } from "@/constants";
import { FoodData } from "@/utils/types/types";

interface ProductCardProps {
  product: Product;
  active: boolean;
  restaurant?: string;
}

const calculateDiscountedPrice = (price: any, discount: any) => {
  return price - price * discount;
};

const ProductCard: FC<ProductCardProps> = ({ product, active, restaurant }) => {
  const { data: session } = useSession();
  const router = useRouter();
  const { addToCart } = useCartStore();
  const putToCart = () => {
    if (session) {
      const discountedPrice = product.discount
        ? calculateDiscountedPrice(product.price, product.discount)
        : product.price;

      const cartProduct: FoodData = {
        _id: String(product.id),
        id: String(product.id),
        title: product.title,
        prep_time: product.prep_time,
        categories: product.categories,
        price: discountedPrice,
        imageUrl: product.imageURL,
        isOutOfStock: false,
        vendor: {
          _id: product.vendor,
          name: product.vendor,
          phone: "",
          owner: "",
          allowPickup: false,
          branch: [],
          operations: [],
        },
        discount: product.discount ?? 0,
        extras: (product.extras ?? []).map((extra) => ({
          quantity: 0,
          _id: String(extra.id),
          id: String(extra.id),
          title: extra.title,
          prep_time: extra.prep_time,
          categories: extra.categories,
          price: extra.price,
          imageUrl: extra.imageURL,
          vendor: {
            _id: product.vendor,
            name: extra.vendor,
          },
          discount: extra.discount,
          slug: extra.slug,
        })),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        slug: product.slug,
        __v: 0,
        quantity: 1,
      };

      addToCart(cartProduct);
    } else {
      router.push("signin");
      toast("Please sign in to add item to cart");
    }
  };

  const isProductOpen = () => {
    if (product.openingDays) {
      const currentDay = new Date()
        .toLocaleString("en-us", { weekday: "short" })
        .toLowerCase();

      return product.openingDays.includes(currentDay);
    }

    return true;
  };

  return (
    <Container isOpen={isProductOpen()}>
      <ImageContainer disabled={!active}>
        <div className="discount_card">{product.discount}</div>
        <Image src={product?.imageURL} alt=".." fill={true} />
        <div className="vendor">{product?.vendor}</div>
        <CartOverlay>
          <CartBtn onClick={putToCart}>
            <HiShoppingBag />
          </CartBtn>
          <PrepTime><p>ready in:</p> <span>{product.prep_time}</span></PrepTime>
        </CartOverlay>
      </ImageContainer>
      <ProductInfo>
        <ProductName
          href={`/food/${product?.slug}`}
          style={{ textDecoration: "none" }}
        >
          {product?.title}
        </ProductName>

        <ProductPrice>₦{product.price}</ProductPrice>
      </ProductInfo>
    </Container>
  );
};

export default ProductCard;
