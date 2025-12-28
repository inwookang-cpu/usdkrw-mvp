export default function Section5() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-2 mb-8 text-center">
            이 환율로 거래하면 어떻게 달라질까요?
          </h2>

          <div className="space-y-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  01
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    수입/수출 상황별 환율 영향
                  </h3>
                  <p className="text-neutral-700">
                    거래 방향에 따라 유리한 환율이 다릅니다
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  02
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    지금 vs 나중, 시점에 따른 가격 차이
                  </h3>
                  <p className="text-neutral-700">
                    환율은 시간에 따라 변동합니다
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                  03
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    선물환(Forward)이 필요한 순간
                  </h3>
                  <p className="text-neutral-700">
                    미래 환율을 미리 고정하는 방법
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg font-medium text-neutral-900">
              환율은 숫자가 아니라, 선택입니다
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
