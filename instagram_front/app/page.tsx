export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Instagram</h1>
        <p className="text-gray-600 mb-4">Welcome to Instagram Clone</p>
        <a
          href="/login"
          className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          로그인하기
        </a>
      </div>
    </div>
  );
}
