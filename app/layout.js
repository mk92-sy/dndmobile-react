import Header from "@/components/include/Header";
import "@/styles/style.scss";
import Footer from "@/components/include/Footer";

export const metadata = {
  title: "디앤디모바일_react",
  viewport: "width=device-width, initial-scale=1",
  keywords: [
    "홈페이지제작",
    " 웹사이트구축",
    " 쇼핑몰제작",
    " 쇼핑몰구축",
    " 모바일웹사이트구축",
    " 모바일홈페이지제작",
    " 웹접근성구축",
    " 웹접근성홈페이지제작",
    " 웹표준구축",
    " 웹표준홈페이지제작",
    " 반응형웹구축",
    " 반응형홈페이지제작",
    " 검색엔진최적화",
    " 사전컨설팅",
    " UIUX컨설팅",
    " si업체",
    " 웹사이트디자인",
    " 기업사이트디자인",
    " 디자인제작",
    " UIUX",
    " seo",
    " 기업웹사이트구축",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body data-aos-easing="ease" data-aos-duration="500" data-aos-delay="0">
        <div className="wrap main">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
