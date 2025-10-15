"use client";

import Image from "next/image";

import ThumWrImage from "../assets/images/thum_wr_m.png";
import ThumShImage from "../assets/images/thum_sh_s.png";
import ConsultingLogo from "../assets/images/consulting_logo.png";
import ThumLoImage from "../assets/images/thum_lotte_m.png";
import ThumAbImage from "../assets/images/thum_abl_m.png";
import ThumScImage from "../assets/images/thum_sc_m.png";
import ThumMrImage from "../assets/images/thum_mr_m.png";
import ThumNhImage from "../assets/images/thum_nh_s.png";
import AwardRedImage from "../assets/images/award_red.png";
import AwardBlueImage from "../assets/images/award_blue.png";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function MainPage() {
  const router = useRouter();
  return (
    <>
      {/* <Image src="/vercel.svg" alt="Vercel logomark" width={20} height={20} /> */}
      <section className="panel intro-panel active" id="intro">
        <section className="thumnail" id="thumbnail-grid">
          <div className="box-lst-wrap">
            <div className="cols">
              <ul className="box-lst masonry-gallery">
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item" role="button" tabIndex="0">
                    <div className="pf-cont" role="button" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      {/* <!-- <Image className="thumb-img" src="../assets/images/thum_samsung_s.png" alt="삼성생명"> --> */}
                      <div className="lottie-wrap thumb-samsung">
                        {/* <!--[S] D : 로띠 --> */}
                        <lottie-player
                          src="../assets/lottie/thumb/samsung.json"
                          background="transparent"
                          loop=""
                          autoplay=""
                        ></lottie-player>
                        {/* <!--[E] D : 로띠 --> */}
                      </div>
                      <button
                        className="thumb-btn"
                        type="button"
                        aria-label="해당화면으로 이동"
                        onClick={() => {}}
                        // onclick="openProjectPopup('pj_samsung', '삼성생명')"
                      ></button>
                      <span className="thumb-label">삼성생명</span>
                    </div>
                    <div className="pf-eff" role="button" aria-hidden="true">
                      <Image className="pf-logo" width={27} height={24} src={AwardBlueImage} alt="앱어워드로고" />
                      <p className="pf-company">삼성그룹</p>
                      <p className="pf-desc">
                        삼성생명
                        <br />
                        더핼스앱 고도화
                      </p>
                      {/* <!-- <button className="thumb-btn" type="button" aria-label="해당화면으로 이동"></button> --> */}
                    </div>
                  </div>
                </li>
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item lg" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      <Image
                        className="thumb-img"
                        width={292}
                        height={373}
                        src={ThumWrImage}
                        alt="우리금융그룹"
                        // src="../assets/images/thum_wr_m.png"
                      />
                      {/* <!-- <button className="thumb-btn" type="button" aria-label="해당화면으로 이동"
								onclick="openProjectPopup('pj_woori','우리금융그룹')"></button>
							<span className="thumb-label">우리금융그룹</span> --> */}
                    </div>
                    <div className="pf-eff" role="button" aria-hidden="true">
                      {/* <!-- <p className="pf-desc">우리금융그룹<br/>MZ플랫폼 위탁 운영</p> --> */}
                      <div className="marquee-wrap">
                        <p className="pf-company">우리금융그룹</p>
                        <ul className="pf-list-item">
                          <li style={{ transform: "translateY(-17px)" }}>
                            <div className="value">우리은행 (개인/법인)사업자 우리WON인증서개발 및 서비스고도화</div>
                          </li>
                          <li style={{ transform: "translateY(146.062px)" }}>
                            <div className="value">통합전자지갑 구축</div>
                          </li>
                          <li style={{ transform: "translateY(210.078px)" }}>
                            <div className="value">비대면 신규상품 개발(CJ ONE PAY 우리은행 계좌개설)</div>
                          </li>
                          <li style={{ transform: "translateY(340.125px)" }}>
                            <div className="value">로보어드바이저 내재화 구축(WM)</div>
                          </li>
                          <li style={{ transform: "translateY(437.156px)" }}>
                            <div className="value">MVNO</div>
                          </li>
                          <li style={{ transform: "translateY(501.171px)" }}>
                            <div className="value">우리카드 PAY 고도화</div>
                          </li>
                          <li style={{ transform: "translateY(565.187px)" }}>
                            <div className="value">비대면 실명인증 고도화</div>
                          </li>
                          <li style={{ transform: "translateY(662.218px)" }}>
                            <div className="value">총무업무지원시스템</div>
                          </li>
                          <li style={{ transform: "translateY(726.234px)" }}>
                            <div className="value">금융포털 고도화</div>
                          </li>
                          <li style={{ transform: "translateY(790.249px)" }}>
                            <div className="value">본인확인 서비스</div>
                          </li>
                          <li style={{ transform: "translateY(854.265px)" }}>
                            <div className="value">마이데이터 운영</div>
                          </li>
                          <li style={{ transform: "translateY(918.281px)" }}>
                            <button
                              className="value pf-openPop"
                              data-project-id="pj_woori"
                              data-project-title="우리금융그룹"
                              data-initial-index="0"
                              aria-label="MZ플랫폼 위탁 운영"
                            >
                              MZ플랫폼 위탁 운영
                              <span className="view-btn">상세보기</span>
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item lg" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      {/* <!-- <Image className="thumb-img" src="../assets/images/thum_kika_m.png" alt="KIKA"> --> */}
                      <div className="lottie-wrap thumb-kika">
                        {/* <!--[S] D : 로띠 --> */}
                        <lottie-player
                          src="../assets/lottie/thumb/KIKA.json"
                          background="transparent"
                          loop=""
                          autoplay=""
                        ></lottie-player>
                        {/* <!--[E] D : 로띠 --> */}
                      </div>
                      <span className="thumb-label">KIKA</span>
                    </div>

                    <div className="pf-eff" role="button" aria-hidden="true">
                      {/* <!-- <Image className="pf-logo" src="../assets/images/svg/award_blue.svg"alt="앱어워드로고"> --> */}
                      <p className="pf-company">KIKA</p>
                      <p className="pf-desc">
                        KIKA
                        <br />
                        비대면 서비스 구축
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="box-lst masonry-gallery">
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item lg" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      {/* <!-- <Image className="thumb-img" src="../assets/images/thum_kb_m.png" alt="KB금융그룹"> --> */}
                      <div className="lottie-wrap thumb-kb">
                        {/* <!--[S] D : 로띠 --> */}
                        <lottie-player
                          src="../assets/lottie/thumb/kb.json"
                          background="transparent"
                          loop=""
                          autoplay=""
                        ></lottie-player>
                        {/* <!--[E] D : 로띠 --> */}
                        {/* <!-- </div>
							<button className="thumb-btn" type="button" aria-label="해당화면으로 이동"
								onclick="openProjectPopup('pj_kb', 'KB금융그룹', 1, event)"></button> --> */}
                        <span className="thumb-label g800">KB금융그룹</span>
                      </div>
                      <div className="pf-eff" aria-hidden="true">
                        {/* <!-- <Image className="pf-logo" src="../assets/images/svg/award_blue.svg"alt="앱어워드로고"/> --> */}
                        <div className="marquee-wrap">
                          <p className="pf-company">KB금융그룹</p>
                          <ul className="pf-list-item">
                            <li style={{ transform: "translateY(-8px)" }}>
                              <div className="value">KB증권 사고예방안내 시스템</div>
                            </li>
                            <li style={{ transform: "translateY(89.0312px)" }}>
                              <button
                                className="value pf-openPop"
                                data-project-id="pj_kb"
                                data-project-title="KB금융그룹"
                                data-initial-index="0"
                                aria-label="국민지갑 모바일 신분증 상세이동"
                              >
                                국민지갑 모바일 신분증
                                <span className="view-btn">상세보기</span>
                              </button>
                            </li>
                            <li style={{ transform: "translateY(214.219px)" }}>
                              <div className="value">책무구조도</div>
                            </li>
                            <li style={{ transform: "translateY(278.235px)" }}>
                              <div className="value">매일 입금 서비스 구축</div>
                            </li>
                            <li style={{ transform: "translateY(342.25px)" }}>
                              <div className="value">국민지갑 디지털 공공서비스 구축</div>
                            </li>
                            <li style={{ transform: "translateY(439.282px)" }}>
                              <div className="value">KB라이프 노인요양 컨설팅 서비스</div>
                            </li>
                            <li style={{ transform: "translateY(536.313px)" }}>
                              <div className="value">e-Capital Market 운영(디자인 및 퍼블)</div>
                            </li>
                            <li style={{ transform: "translateY(633.344px)" }}>
                              <button
                                className="value pf-openPop"
                                data-project-id="pj_kb"
                                data-project-title="KB금융그룹"
                                data-initial-index="1"
                                aria-label="비대면 마케팅 TOOL 구축 상세이동"
                              >
                                비대면 마케팅 TOOL 구축
                                <span className="view-btn">상세보기</span>
                              </button>
                              {/* <!-- <button className="value"
												onclick="openProjectPopup('pj_kb', 'KB금융그룹', 1, event)"
												aria-label="해당화면으로 이동">비대면 마케팅 TOOL 구축
												<span className="view-btn">상세보기</span>
											</button> --> */}
                            </li>
                            <li style={{ transform: "translateY(758.532px)" }}>
                              <div className="value">e-Capital Market 운영</div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      <Image
                        className="thumb-img"
                        width={292}
                        height={263}
                        src={ThumShImage}
                        // src="./(assets)/images/thum_sh_s.png"
                        alt="수협은행"
                      />
                      <span className="thumb-label">수협은행</span>
                    </div>
                    <div className="pf-eff" role="button" aria-hidden="true">
                      <Image className="pf-logo" width={88} height={24} src={ConsultingLogo} alt="컨설팅로고" />
                      <p className="pf-company">수협은행</p>
                      <p className="pf-desc">
                        비대면플랫폼
                        <br />
                        전략수립 및<br />
                        인터넷뱅킹 재구축
                      </p>
                    </div>
                  </div>
                </li>
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item lg" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      <Image className="thumb-img" width={292} height={373} src={ThumLoImage} alt="롯데웰푸드" />
                      <span className="thumb-label">롯데웰푸드</span>
                    </div>
                    <div className="pf-eff" role="button" aria-hidden="true">
                      {/* <!-- <Image className="pf-logo" src="../assets/images/consulting_logo.png"alt="앱어워드로고"> --> */}
                      <p className="pf-company">롯데웰푸드</p>
                      <p className="pf-desc">
                        롯데웰푸드
                        <br />
                        SFA 영업지원
                        <br />
                        시스템
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="cols">
              <ul className="box-lst masonry-gallery">
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      {/* <!-- <Image className="thumb-img" src="../assets/images/thum_hd_s.png" alt="현대카드"> --> */}
                      <div className="lottie-wrap thumb-hdCard">
                        {/* <!--[S] D : 로띠 --> */}
                        <lottie-player
                          src="../assets/lottie/thumb/hdCard.json"
                          background="transparent"
                          loop=""
                          autoplay=""
                        ></lottie-player>
                        {/* <!--[E] D : 로띠 --> */}
                      </div>
                      <button
                        className="thumb-btn"
                        type="button"
                        aria-label="해당화면으로 이동"
                        onClick={() => {}}
                        // onclick="openProjectPopup('pj_hyundai','현대카드')"
                      ></button>
                      <span className="thumb-label">현대카드</span>
                    </div>

                    <div className="pf-eff" role="button" aria-hidden="true">
                      {/* <!-- <Image className="pf-logo" src="../assets/images/svg/award_blue.svg"alt="앱어워드로고"> --> */}
                      <p className="pf-company">현대카드</p>
                      <p className="pf-desc">
                        현대카드
                        <br />
                        with M MALL
                      </p>
                    </div>
                  </div>
                </li>
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item lg" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      <Image className="thumb-img" width={292} height={373} src={ThumAbImage} alt="ABL생명" />
                      <span className="thumb-label">ABL생명</span>
                    </div>

                    <div className="pf-eff" role="button" aria-hidden="true">
                      {/* <!-- <Image className="pf-logo" src="../assets/images/svg/award_blue.svg"alt="앱어워드로고"> --> */}
                      <p className="pf-company">ABL생명</p>
                      <p className="pf-desc">
                        ABL생명
                        <br />
                        보장분석 서비스
                        <br />
                        고도화
                      </p>
                    </div>
                  </div>
                </li>
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item lg" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      <Image className="thumb-img" width={292} height={373} src={ThumScImage} alt="SC제일은행" />
                      {/* <!-- <button className="thumb-btn" type="button" aria-label="해당화면으로 이동"
								onclick="openProjectPopup('pj_sc','SC제일은행')"></button> 
							<span className="thumb-label">SC제일은행</span> --> */}
                    </div>

                    <div className="pf-eff" role="button" aria-hidden="true">
                      <Image
                        className="pf-logo"
                        width={27}
                        height={24}
                        src={AwardRedImage}
                        // src="../assets/images/award_red.png"
                        alt="앱어워드로고"
                      />

                      {/* <!-- <p className="pf-desc">SC제일은행</br/>비즈니스 뱅킹</p> --> */}
                      <div className="marquee-wrap">
                        <p className="pf-company">SC제일은행</p>
                        <ul className="pf-list-item">
                          <li style={{ transform: "translateY(-65px)" }}>
                            <div className="value">하이브리드(화상 상담)세일즈모델 도입</div>
                          </li>
                          <li style={{ transform: "translateY(32.0312px)" }}>
                            <div className="value">실시간 외화매매 (WFX) 프로젝트</div>
                          </li>
                          <li style={{ transform: "translateY(129.062px)" }}>
                            <div className="value">신분증 인식시스템 기능개선</div>
                          </li>
                          <li style={{ transform: "translateY(226.094px)" }}>
                            <div className="value">WM</div>
                          </li>
                          <li style={{ transform: "translateY(290.109px)" }}>
                            <div className="value">방문판매법 사전안내 통합솔루션 구축</div>
                          </li>
                          <li style={{ transform: "translateY(387.14px)" }}>
                            <div className="value">One Product 전산 개발</div>
                          </li>
                          <li style={{ transform: "translateY(484.172px)" }}>
                            <div className="value">주택담보대출 이동시스템 (3차)</div>
                          </li>
                          <li style={{ transform: "translateY(581.203px)" }}>
                            <div className="value">신용대출 모바일연기갱신 개발</div>
                          </li>
                          <li style={{ transform: "translateY(678.234px)" }}>
                            <div className="value">신분증 안면인식 공동시스템 구축</div>
                          </li>
                          <li style={{ transform: "translateY(775.265px)" }}>
                            <div className="value">주택담보대출 이동시스템</div>
                          </li>
                          <li style={{ transform: "translateY(872.296px)" }}>
                            <div className="value">개인인터넷뱅킹 웹접근성 향상</div>
                          </li>
                          <li style={{ transform: "translateY(969.328px)" }}>
                            <div className="value">금소법대응(2차)</div>
                          </li>
                          <li style={{ transform: "translateY(1033.34px)" }}>
                            <div className="value">Funds SA Revamp 프로젝트</div>
                          </li>
                          <li style={{ transform: "translateY(1130.37px)" }}>
                            <div className="value">대출이동</div>
                          </li>
                          <li style={{ transform: "translateY(1194.39px)" }}>
                            <button
                              className="value pf-openPop"
                              data-project-id="pj_sc"
                              data-project-title="SC제일은행"
                              data-initial-index="0"
                              aria-label="SC제일은행 비즈니스 뱅킹 상세이동"
                            >
                              SC제일은행 비즈니스 뱅킹
                              <span className="view-btn">상세보기</span>
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="box-lst masonry-gallery">
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item lg" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      {/* <!-- <Image className="thumb-img" src="../assets/images/thum_hn_m.png" alt="하나금융그룹"> --> */}
                      <div className="lottie-wrap thumb-hanacard">
                        {/* <!--[S] D : 로띠 --> */}
                        <lottie-player
                          src="../assets/lottie/thumb/hanacard.json"
                          background="transparent"
                          loop=""
                          autoplay=""
                        ></lottie-player>
                        {/* <!--[E] D : 로띠 --> */}
                      </div>
                      <button
                        className="thumb-btn"
                        type="button"
                        aria-label="해당화면으로 이동"
                        onClick={() => {}}
                        // onclick="openProjectPopup('pj_hana','하나금융그룹')"
                      ></button>
                      <span className="thumb-label">하나금융그룹</span>
                    </div>

                    <div className="pf-eff" role="button" aria-hidden="true">
                      <Image className="pf-logo" width={27} height={24} src={AwardBlueImage} alt="앱어워드로고" />
                      <p className="pf-company">하나금융그룹</p>
                      <p className="pf-desc">
                        하나카드
                        <br />
                        하나머니앱 고도화
                      </p>
                    </div>
                  </div>
                </li>
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item lg" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      <Image className="thumb-img" width={292} height={373} src={ThumMrImage} alt="미래에셋생명" />
                      <span className="thumb-label">미래에셋생명 </span>
                    </div>

                    <div className="pf-eff" role="button" aria-hidden="true">
                      <Image className="pf-logo" width={27} height={24} src={AwardBlueImage} alt="앱어워드로고" />
                      <p className="pf-company">미래에셋생명</p>
                      <p className="pf-desc">
                        미래에셋생명
                        <br />
                        영업지원시스템
                        <br />
                        재구축
                      </p>
                    </div>
                  </div>
                </li>
                <li className="portfolio-item visible" style={{ opacity: 1, visibility: "inherit" }}>
                  <div className="pf-item" role="button" tabIndex="0">
                    <div className="pf-cont" aria-hidden="false">
                      <p className="portfolio-tit"></p>
                      <Image className="thumb-img" width={292} height={263} src={ThumNhImage} alt="NH농협생명" />
                      <span className="thumb-label">NH농협생명</span>
                    </div>

                    <div className="pf-eff" role="button" aria-hidden="true">
                      <Image className="pf-logo" width={88} height={24} src={ConsultingLogo} alt="컨설팅로고" />
                      <p className="pf-company">NH농협생명</p>
                      <p className="pf-desc">
                        NH농협생명
                        <br />
                        ISP 컨설팅 디자인
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="pf-btn-wrap aos-init aos-animate" data-aos="fade-up" data-aos-duration="300">
            <button className="btn" type="button" onClick={() => router.push("/project")}>
              View more
            </button>
          </div>
        </section>

        <section className="pjt-con-wrap btm-aboutus">
          <div className="pjt-top-full">
            <div className="pjt-title">
              <div className="btm-banner-wrap aos-init aos-animate" data-aos="fade-up" data-aos-duration="700">
                <Link role="button" className="about-banner" href="/about">
                  <p className="btm-title">ABOUT US</p>
                  <span className="btm-txt">아름다운 디지털 환경을 만들어 갑니다</span>
                  <span className="view-more-btn" role="button">
                    View more
                  </span>
                  {/* <!-- <Image src="/dist/assets/images/bg_aboutus_origin.png" alt="about us"> --> */}
                </Link>
              </div>

              <div className="btm-banner-wrap black aos-init aos-animate" data-aos="fade-up" data-aos-duration="700">
                <Link role="button" className="about-banner" href="/recruit">
                  <p className="btm-title">Recruit</p>
                  <span className="btm-txt">디앤디모바일과 같이 생각할 ‘DND CREW’를 초대합니다</span>
                  <span className="view-more-btn" role="button">
                    View more
                  </span>
                  {/* <!-- <Image src="/dist/assets/images/bg_aboutus_origin.png" alt="about us"> --> */}
                </Link>
              </div>
              <div className="btm-banner-wrap white aos-init aos-animate" data-aos="fade-up" data-aos-duration="700">
                <Link role="button" className="about-banner" href="/contact">
                  <p className="btm-title">CONTACT</p>
                  <span className="btm-txt">풍부한 경험과 전문성으로 보답합니다</span>
                  <span className="view-more-btn" role="button">
                    View more
                  </span>
                  {/* <!-- <Image src="/dist/assets/images/bg_aboutus_origin.png" alt="about us"> --> */}
                </Link>
                <div className="didi">
                  {/* <!--[S] D : 로띠 --> */}
                  <lottie-player
                    src="../assets/lottie/dd.json"
                    background="transparent"
                    loop=""
                    autoplay=""
                  ></lottie-player>
                  {/* <!--[E] D : 로띠 --> */}
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
    </>
  );
}
