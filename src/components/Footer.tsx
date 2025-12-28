export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 py-12">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              달러원<span className="text-primary-500">.co.kr</span>
            </h3>
            <p className="text-sm text-neutral-400">한국 환율의 새로운 기준</p>
          </div>

          <div className="pt-4 border-t border-neutral-800 w-full max-w-md">
            <p className="text-sm text-neutral-500">
              Powered by <span className="text-primary-500 font-medium">StableFX</span>
            </p>
          </div>

          <div className="pt-4">
            <p className="text-xs text-neutral-600">
              © {new Date().getFullYear()} 달러원.co.kr. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
