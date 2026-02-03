export default function TrustBar() {
  return (
    <section className="relative z-20 px-4">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-xl -mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 py-8 text-center border border-gray-100">
        <div>
          <p className="font-semibold">Police Verified</p>
          <p className="text-xs text-gray-500">Documentation checked</p>
        </div>
        <div>
          <p className="font-semibold">Background Checked</p>
          <p className="text-xs text-gray-500">Multi-layer verification</p>
        </div>
        <div>
          <p className="font-semibold">Vaccinated</p>
          <p className="text-xs text-gray-500">Health compliant</p>
        </div>
        <div>
          <p className="font-semibold">Trained Professionals</p>
          <p className="text-xs text-gray-500">Ongoing upskilling</p>
        </div>
      </div>
    </section>
  )
}
