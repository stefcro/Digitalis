export default function AdCreatives() {
  const adCreatives = [
    {
      id: 1,
      name: "Growth Solutions Focus",
      description: "Complete growth solutions with 15-30 day results timeline",
      filename: "meta-ad-1.png"
    },
    {
      id: 2,
      name: "Problem-Solution Approach", 
      description: "Stop hoping, start being sought after - with stats and pricing",
      filename: "meta-ad-2.png"
    },
    {
      id: 3,
      name: "Case Study Social Proof",
      description: "Fast results with Megatehna case study and credibility focus",
      filename: "meta-ad-3.png"
    }
  ];

  const handleDownload = (filename: string) => {
    const link = document.createElement('a');
    link.href = `/ad-creatives/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Meta Ads Creatives - Digitalis
          </h1>
          <p className="text-xl text-gray-600">
            1080x1080 PNG files ready for your Meta Ads campaigns
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {adCreatives.map((creative) => (
            <div key={creative.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-6">
                <img 
                  src={`/ad-creatives/${creative.filename}`}
                  alt={creative.name}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {creative.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {creative.description}
                </p>
                <button
                  onClick={() => handleDownload(creative.filename)}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Download PNG (1080x1080)
                </button>
                <a
                  href={`/ad-creatives/${creative.filename}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block mt-2 text-center text-blue-600 hover:text-blue-800 text-sm"
                >
                  View Full Size
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Direct Download Links
            </h2>
            <div className="space-y-2">
              {adCreatives.map((creative) => (
                <div key={creative.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <span className="font-medium">{creative.name}</span>
                  <a 
                    href={`/ad-creatives/${creative.filename}`}
                    download={creative.filename}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    {window.location.origin}/ad-creatives/{creative.filename}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}