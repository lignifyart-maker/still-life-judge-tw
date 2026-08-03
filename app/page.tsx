import type { Metadata } from "next";
import { loadPosts } from "./review-loader";
import PhotoFeed from "./PhotoFeed";

export const metadata: Metadata = {
  title: "靜物評圖串 · 第 01 集",
  description: "10 幅虛構靜物畫投稿，由靜物裁判逐幅盲評。物件不會說話，構圖會替它們分配音量。",
};

export default function Home() {
  return <PhotoFeed posts={loadPosts()} />;
}
