export default function Section2() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-2 mb-8 text-center">
            같은 달러-원인데, 왜 가격이 다를까요?
          </h2>

          <p className="body-text mb-6">
            은행 앱, 포털 사이트, 뉴스에 나오는 환율. 전부 달라 보이지만 실제로는 더 다릅니다.
          </p>

          <div className="space-y-4 mb-8 pl-6">
            <div className="flex items-start">
              <span className="inline-block w-2 h-2 bg-primary-600 rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <p className="body-text">고시환율 vs 실제 거래 환율</p>
            </div>
            <div className="flex items-start">
              <span className="inline-block w-2 h-2 bg-primary-600 rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <p className="body-text">숨어있는 수수료와 스프레드</p>
            </div>
            <div className="flex items-start">
              <span className="inline-block w-2 h-2 bg-primary-600 rounded-full mt-2 mr-4 flex-shrink-0"></span>
              <p className="body-text">거래 규모와 시점에 따라 바뀌는 가격</p>
            </div>
          </div>

          <blockquote className="border-l-4 border-primary-600 pl-6 py-4 bg-neutral-50 rounded-r-lg">
            <p className="body-text italic text-neutral-800">
              &ldquo;대부분은 '보기 쉬운 환율'로 확인하고, '다른 환율'로 거래합니다&rdquo;
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
