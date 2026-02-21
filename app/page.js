"use client";
import { BellIcon, BoltIcon, ClipboardDocumentListIcon, EllipsisHorizontalCircleIcon, EnvelopeIcon, HomeIcon, MagnifyingGlassIcon, UserGroupIcon, UserIcon } from "@heroicons/react/24/outline";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { addDoc, collection, getDocs, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase";
import { useRouter } from "next/navigation";
import PostElement from "@/components/postElement/PostElement.jsx";
import LeftSection from "@/components/sharedSections/LeftSection";
import { useRecoilState } from "recoil";
import { activeNavLinkAtom } from "./store";

export const navLinks = [
  {
    id: 0,
    title: "home",
    link: "/home",
    icon: <HomeIcon className="h-8 w-8 stroke-white" />,
  },
  {
    id: 1,
    title: "explore",
    link: "/explore",
    icon: <MagnifyingGlassIcon className="h-8 w-8 stroke-white" />,
  },
  {
    id: 2,
    title: "notifications",
    link: "/notifications",
    icon: <BellIcon className="h-8 w-8 stroke-white" />,
  },
  {
    id: 3,
    title: "messages",
    link: "/messages",
    icon: <EnvelopeIcon className="h-8 w-8 stroke-white" />,
  },
  {
    id: 4,
    title: "lists",
    link: "/lists",
    icon: <ClipboardDocumentListIcon className="h-8 w-8 stroke-white" />,
  },
  {
    id: 5,
    title: "communities",
    link: "/communities",
    icon: <UserGroupIcon className="h-8 w-8 stroke-white" />,
  },
  {
    id: 6,
    title: "verified-Orgs",
    link: "/verified-Orgs",
    icon: <BoltIcon className="h-8 w-8 stroke-white" />,
  },
  {
    id: 7,
    title: "profile",
    link: "/profile",
    icon: <UserIcon className="h-8 w-8 stroke-white" />,
  },
  {
    id: 8,
    title: "more",
    link: "/more",
    icon: <EllipsisHorizontalCircleIcon className="h-8 w-8 stroke-white" />,
  },
];

export default function Home() {
  const [activeNavLink, setActiveNavLink] = useRecoilState(activeNavLinkAtom);
  const [activeTab, setActiveTab] = useState(0);
  const { data: session } = useSession();
  const router = useRouter();

  const [post, setPost] = useState("");
  const [loading, setLoading] = useState(false);
  const [isClient, setIsclient] = useState(false);

  useEffect(() => {
    setIsclient(true);
  }, []);

  const addPost = async () => {
    if (!session) {
      router.push("/auth/signin");
    } else {
      setLoading(true);
      await addDoc(collection(db, "posts"), {
        content: post,
        Timestamp: serverTimestamp(),
        author: {
          name: session?.user?.name,
          email: session?.user?.email,
          image: session?.user?.image,
          username: session?.user?.name,
        },
      });
      setPost("");
      setLoading(false);
    }
  };

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const postDocs = await getDocs(collection(db, "posts"));
      if (postDocs.docs.length > 0) {
        setPosts(postDocs.docs);
      } else {
        setPosts([]);
      }
    };
    fetchPosts();
  }, []);

    if (!isClient) {
    return null; // skip SSR tree mismatch
  }

  return (
    <main className="main-body">
      {/* left */}
      <LeftSection />

      {/* middle */}
      <div className="col-span-2 border-x border-[#161616]">
        <h2 className="text-white text-lg md:text-xl px-4 font-bold py-6">
          {activeNavLink}
        </h2>
        <div className="items-center justify-center flex space-x-4 w-full text-white text-lg">
          <span
            onClick={() => setActiveTab(0)}
            className={`${activeTab === 0 ? "active-tab" : "tab"}`}
          >
            For You
          </span>
          <span
            onClick={() => setActiveTab(1)}
            className={`${activeTab === 1 ? "active-tab" : "tab"}`}
          >
            Following
          </span>
        </div>
        <div className="border-y border-[#161616] py-2">
          <input
            type="text"
            value={post}
            onChange={(e) => setPost(e.target.value)}
            placeholder="What is happening ?"
            className="w-full text-lg lg:text-xl py-6 px-4 bg-transparent text-white placeholder:text-white/40 outline-none"
          />
          <span className="items-end justify-end flex pr-2">
            <button
              onClick={addPost}
              disabled={loading}
              className="post-button w-[6vw] py-2"
            >
              {loading ? "Posting..." : "Post"}
            </button>
          </span>
        </div>

        {/* posts */}
        <div className="w-full items-start justify-start flex flex-col space-y-4">
          {posts.map((post) => (
            // <PostElement key={post.id} post={post.data()} />
              <PostElement key={post.id} docId={post.id} data={post.data()} />

          ))}
        </div>
      </div>

      {/* right */}
      <div className="col-span-1"></div>
    </main>
  );
}

