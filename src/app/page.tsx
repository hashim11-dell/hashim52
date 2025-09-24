// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-6">Intro to GPT</h1>
      
      <div className="mb-6">
        <Image
          src="/ai pic2.webp" // ye image aap public folder me dalain
          alt="GPT Illustration"
          width={400}
          height={300}
          className="rounded-lg shadow-lg"
        />
      </div>

      <p className="text-lg max-w-xl text-center">
        GPT (Generative Pre-trained Transformer) ek AI model hai jo human-like text generate karta hai. 
        Aap isse questions pooch sakte hain, content likhva sakte hain, aur creative ideas generate kar sakte hain.
      </p>
    </main>
  );
}
