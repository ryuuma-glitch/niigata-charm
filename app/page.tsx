"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Sparkles, MapPin, Hammer, Heart } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const steps = [
  { icon: MapPin, title: "名物を選ぶ", text: "新潟の名産の中から“かわいい形”を探す。" },
  { icon: Hammer, title: "3Dで作る", text: "試作を繰り返し、理想の形に近づける。" },
  { icon: Heart, title: "届ける", text: "押して楽しい、小さな新潟を届ける。" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f4ee] text-[#1f1a17]">

      {/* HEADER */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-black/5 bg-[#f7f4ee]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <div className="text-lg font-bold tracking-[0.12em] md:text-xl">
            にいがたちゃーむ
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-black/70">
            <a href="#about">ABOUT</a>
            <a href="#product">PRODUCT</a>
            <a href="#story">STORY</a>
            <a href="#shop">SHOP</a>
          </nav>
          <a href="https://niigatacharm.base.shop" target="_blank" className="bg-black text-white px-4 py-2 rounded-full">
            SHOPへ
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="pt-32 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <p className="mb-4 text-sm text-gray-500 flex items-center gap-2">
            <Sparkles size={16} /> Niigata 3D Brand
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            新潟の名産を、<br />手のひらに。
          </h1>
          <p className="mt-6 text-gray-600">
            にいがたちゃーむは、新潟の名産を3Dプリントで再現したブランドです。
          </p>

          <div className="mt-6 flex gap-4">
            <a href="#product" className="bg-black text-white px-6 py-3 rounded-full flex items-center">
              商品を見る <ArrowRight className="ml-2" size={18} />
            </a>
            <a href="https://instagram.com/niigata_charm" target="_blank" className="border px-6 py-3 rounded-full">
              Instagram ↗
            </a>
          </div>
        </motion.div>

        {/* IMAGE */}
        <div className="flex justify-center items-center">
          <img src="/hegisoba.jpg" className="rounded-2xl shadow-lg max-w-sm" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          食べられないけど、押したくなる。
        </h2>
        <p className="max-w-xl mx-auto text-gray-600">
          新潟の名産を「触れる体験」に。
        </p>
      </section>

      {/* PRODUCT */}
      <section id="product" className="bg-[#fffaf2] py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">
          思わず押したくなる、へぎそば。
        </h2>

        <div className="bg-white p-10 rounded-2xl shadow max-w-xl mx-auto">
          <img src="/hegisoba.jpg" className="rounded-xl mb-6" />

          <p className="text-sm text-gray-400 mb-2">
            SNSで話題のクリックアイテム
          </p>

          <p className="text-gray-700 mb-4 text-lg">
            カチカチ音がクセになる、新潟の新しい体験。
          </p>

          <p className="font-bold text-xl mb-4">
            ¥1,200〜¥1,500
          </p>

          <a href="https://niigatacharm.base.shop" target="_blank"
            className="bg-black text-white px-6 py-3 rounded-full inline-block">
            今すぐチェック →
          </a>
        </div>
      </section>

      {/* STORY */}
      <section id="story" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">制作の流れ</h2>

        <div className="space-y-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flex gap-4 items-center">
                <div className="bg-black text-white p-3 rounded-full">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold">{step.title}</h3>
                  <p className="text-gray-600">{step.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SHOP */}
      <section id="shop" className="bg-black text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">まもなく販売開始</h2>
        <p className="mb-6">BASEで公開予定</p>

        <a href="https://niigatacharm.base.shop" target="_blank" className="bg-white text-black px-6 py-3 rounded-full inline-flex items-center">
          BASEを見る <ShoppingBag className="ml-2" size={18} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-sm text-gray-500">
        © にいがたちゃーむ
      </footer>
    </main>
  );
}