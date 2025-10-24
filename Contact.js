export default function Contact() {
  return (
    <section className="py-16 bg-gray-100 text-center text-gray-800">
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
      <p className="text-lg mb-8">I’d love to connect! You can reach me at:</p>
      
      <div className="space-y-3">
        <p><strong>Email:</strong> <a href="mailto:kavya@example.com" className="text-blue-600">kavya@example.com</a></p>
        <p><strong>LinkedIn:</strong> <a href="https://linkedin.com" className="text-blue-600">linkedin.com/in/naga-kavya</a></p>
        <p><strong>GitHub:</strong> <a href="https://github.com" className="text-blue-600">github.com/nagakavya</a></p>
      </div>
    </section>
  );
}
