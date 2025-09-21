 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-950 text-white relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@gaming.com" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700">✉️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-purple-800 to-indigo-800"
      >
        <h1 className="text-5xl font-extrabold mb-4">Welcome to Gaming World 🎮</h1>
        <p className="text-lg max-w-2xl mb-6 text-gray-200">
          Experience the best games, latest news, and futuristic gaming features all in one place.
        </p>
        <a
          href="#features"
          className="bg-white text-purple-700 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Explore Features
        </a>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Gaming Features</h2>
          <p className="text-gray-400 mb-12">
            Everything you need for the ultimate gaming experience.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">⚡ High Performance</h3>
              <p>Optimized servers and smooth gameplay without lags.</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🎧 Multiplayer</h3>
              <p>Play with friends worldwide in real-time.</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🏆 Tournaments</h3>
              <p>Compete in global e-sports tournaments & win rewards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="py-20 px-6 bg-gray-950">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Popular Games</h2>
          <p className="text-gray-400 mb-12">Check out trending games in our collection.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🔥 Battle Arena</h3>
              <p>Fast-paced multiplayer battle experience.</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🚗 Racing X</h3>
              <p>High-speed futuristic racing with stunning visuals.</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🧟 Zombie Quest</h3>
              <p>Survive the apocalypse in thrilling adventures.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-900">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Gaming World</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            We are passionate gamers bringing the best of technology, creativity, and fun to the
            gaming community. Join us to be part of the future of gaming.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-gray-800 rounded-xl shadow-md w-64">
              🎮 <h3 className="font-semibold mt-2">Next-Gen Gaming</h3>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl shadow-md w-64">
              🌍 <h3 className="font-semibold mt-2">Worldwide Community</h3>
            </div>
            <div className="p-6 bg-gray-800 rounded-xl shadow-md w-64">
              🕹️ <h3 className="font-semibold mt-2">Innovative Gameplay</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-400 mb-8">Got questions? Let’s level up together!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@gaming.com" className="text-purple-400">info@gaming.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-purple-400">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border p-3 rounded-lg w-full text-black" />
            <input type="email" placeholder="Your Email" className="border p-3 rounded-lg w-full text-black" />
            <textarea placeholder="Your Message" rows={4} className="border p-3 rounded-lg w-full text-black"></textarea>
            <button type="submit" className="bg-purple-600 text-white py-3 px-6 rounded-full hover:bg-purple-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Gaming World. All rights reserved.</p>
        <p>📧 info@gaming.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
