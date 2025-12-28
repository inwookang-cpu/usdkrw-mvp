export default function Section3() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-2 mb-8 text-center">
            달러원은 '참고용 환율'이 아닙니다
          </h2>

          <div className="space-y-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">1</span>
                </div>
                <p className="body-text">시장 기준에 가까운 환율 구조</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">2</span>
                </div>
                <p className="body-text">은행별 환율 차이와 그 이유</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-primary-600 font-bold">3</span>
                </div>
                <p className="body-text">실제 거래 전 확인할 수 있는 기준점</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="micro-text">
              단순 계산기가 아니라, 환율을 이해하는 첫 화면입니다
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
