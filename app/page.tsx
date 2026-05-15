"use client";

import { useEffect, useState } from "react";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  instagram?: string;
  threads?: string;
  avatar?: string;
  bio?: string;
  followers: string[];
  following: string[];
};

type Comment = {
  id: number;
  username: string;
  text: string;
};

type Message = {
  id: number;
  sender: string;
  receiver: string;
  text: string;
  createdAt: string;
};

type Notification = {
  id: number;
  text: string;
};

type Post = {
  id: number;
  author: string;
  username: string;
  avatar?: string;
  image?: string;
  text: string;
  likes: number;
  likedBy: string[];
  comments: Comment[];
  createdAt: string;
};

type FamousPerson = {
  name: string;
  username: string;
  avatar: string;
};

export default function Home() {
  const [page, setPage] = useState<
    "login" | "register" | "profile"
  >("login");

  const [currentUser, setCurrentUser] =
    useState<User | null>(null);

  const [users, setUsers] = useState<User[]>([]);

  const [selectedTab, setSelectedTab] =
    useState("foryou");

  const [selectedChat, setSelectedChat] =
    useState("");

  const [viewProfile, setViewProfile] =
    useState<any>(null);

  const [postText, setPostText] = useState("");

  const [postImage, setPostImage] =
    useState("");

  const [search, setSearch] = useState("");

  const [showPostModal, setShowPostModal] =
    useState(false);

  const [messageText, setMessageText] =
    useState("");

  const [messages, setMessages] = useState<
    Message[]
  >([]);

  const [notifications, setNotifications] =
    useState<Notification[]>([]);

  const [commentInputs, setCommentInputs] =
    useState<{ [key: number]: string }>({});

  const [darkMode, setDarkMode] =
    useState(true);

  // POSTS
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: "Lionel Messi",
      username: "messi",
      avatar:
        "https://i.pravatar.cc/150?img=11",
      image:
        "https://images.unsplash.com/photo-1517466787929-bc90951d0974?q=80&w=1200&auto=format&fit=crop",
      text: "World Cup memories 🏆",
      likes: 12,
      likedBy: [],
      comments: [],
      createdAt: "2h ago",
    },
    {
      id: 2,
      author: "Cristiano Ronaldo",
      username: "cristiano",
      avatar:
        "https://i.pravatar.cc/150?img=12",
      image:
        "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1200&auto=format&fit=crop",
      text: "Hard work every day ⚽",
      likes: 21,
      likedBy: [],
      comments: [],
      createdAt: "5h ago",
    },
  ]);

  // PEOPLE
  const people: FamousPerson[] = [
    {
      name: "Lionel Messi",
      username: "messi",
      avatar:
        "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Cristiano Ronaldo",
      username: "cristiano",
      avatar:
        "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Kylian Mbappé",
      username: "mbappe",
      avatar:
        "https://i.pravatar.cc/150?img=13",
    },
    {
      name: "Taylor Swift",
      username: "taylorswift",
      avatar:
        "https://i.pravatar.cc/150?img=16",
    },
  ];

  // LOAD
  useEffect(() => {
    const savedUsers =
      localStorage.getItem("users");

    const savedCurrentUser =
      localStorage.getItem("currentUser");

    const savedPosts =
      localStorage.getItem("posts");

    const savedMessages =
      localStorage.getItem("messages");

    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }

    if (savedCurrentUser) {
      const parsedUser = JSON.parse(
        savedCurrentUser
      );

      setCurrentUser(parsedUser);

      setPage("profile");
    }

    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }

    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );
  }, [users]);

  useEffect(() => {
    localStorage.setItem(
      "posts",
      JSON.stringify(posts)
    );
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(
      "messages",
      JSON.stringify(messages)
    );
  }, [messages]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
      );
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  // LOGIN STATES
  const [loginEmail, setLoginEmail] =
    useState("");

  const [loginPassword, setLoginPassword] =
    useState("");

  const [loginError, setLoginError] =
    useState("");

  // REGISTER STATES
  const [regFirst, setRegFirst] = useState("");

  const [regLast, setRegLast] = useState("");

  const [regEmail, setRegEmail] = useState("");

  const [regPassword, setRegPassword] =
    useState("");

  const [regInstagram, setRegInstagram] =
    useState("");

  const [regThreads, setRegThreads] =
    useState("");

  const [regAvatar, setRegAvatar] =
    useState("");

  const [regBio, setRegBio] =
    useState("");

  const [regError, setRegError] = useState("");

  const [loading, setLoading] =
    useState(false);

  // LOGIN
  const handleLogin = () => {
    setLoginError("");

    if (!loginEmail || !loginPassword) {
      setLoginError("Fill all fields");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const user = users.find(
        (u) =>
          u.email.toLowerCase() ===
            loginEmail.toLowerCase() &&
          u.password === loginPassword
      );

      if (user) {
        setCurrentUser(user);
        setPage("profile");
      } else {
        setLoginError(
          "Wrong email or password"
        );
      }

      setLoading(false);
    }, 700);
  };

  // REGISTER
  const handleRegister = () => {
    setRegError("");

    if (
      !regFirst ||
      !regLast ||
      !regEmail ||
      !regPassword
    ) {
      setRegError("Fill all required fields");
      return;
    }

    const existingUser = users.find(
      (u) =>
        u.email.toLowerCase() ===
        regEmail.toLowerCase()
    );

    if (existingUser) {
      setRegError("Email already used");
      return;
    }

    setLoading(true);

    const newUser: User = {
      id: Date.now().toString(),
      firstName: regFirst,
      lastName: regLast,
      email: regEmail,
      password: regPassword,
      instagram: regInstagram,
      threads: regThreads,
      avatar:
        regAvatar ||
        "https://i.pravatar.cc/150",
      bio: regBio,
      followers: [],
      following: [],
    };

    setTimeout(() => {
      setUsers([...users, newUser]);

      setCurrentUser(newUser);

      setPage("profile");

      setLoading(false);
    }, 700);
  };

  // LOGOUT
  const handleLogout = () => {
    setCurrentUser(null);
    setPage("login");
  };

  // FOLLOW
  const handleFollow = (
    username: string
  ) => {
    if (!currentUser) return;

    const alreadyFollowing =
      currentUser.following.includes(
        username
      );

    const updatedUser = {
      ...currentUser,
      following: alreadyFollowing
        ? currentUser.following.filter(
            (u) => u !== username
          )
        : [
            ...currentUser.following,
            username,
          ],
    };

    setCurrentUser(updatedUser);

    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? updatedUser
          : u
      )
    );

    setNotifications((prev) => [
      {
        id: Date.now(),
        text: alreadyFollowing
          ? `Unfollowed @${username}`
          : `You followed @${username}`,
      },
      ...prev,
    ]);
  };

  // LIKE
  const handleLike = (postId: number) => {
    if (!currentUser) return;

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId)
          return post;

        const alreadyLiked =
          post.likedBy.includes(
            currentUser.id
          );

        return {
          ...post,
          likes: alreadyLiked
            ? post.likes - 1
            : post.likes + 1,
          likedBy: alreadyLiked
            ? post.likedBy.filter(
                (id) =>
                  id !== currentUser.id
              )
            : [
                ...post.likedBy,
                currentUser.id,
              ],
        };
      })
    );
  };

  // COMMENT
  const handleComment = (postId: number) => {
    if (!currentUser) return;

    const text = commentInputs[postId];

    if (!text?.trim()) return;

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId)
          return post;

        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: Date.now(),
              username:
                currentUser.instagram ||
                currentUser.firstName,
              text,
            },
          ],
        };
      })
    );

    setCommentInputs((prev) => ({
      ...prev,
      [postId]: "",
    }));
  };

  // CREATE POST
  const createPost = () => {
    if (!postText.trim()) return;

    const newPost: Post = {
      id: Date.now(),
      author: `${currentUser?.firstName} ${currentUser?.lastName}`,
      username:
        currentUser?.instagram ||
        currentUser?.threads ||
        "user",
      avatar: currentUser?.avatar,
      image: postImage,
      text: postText,
      likes: 0,
      likedBy: [],
      comments: [],
      createdAt: "now",
    };

    setPosts((prev) => [
      newPost,
      ...prev,
    ]);

    setPostText("");
    setPostImage("");
    setShowPostModal(false);
  };

  // SEND MESSAGE
  const sendMessage = () => {
    if (
      !messageText.trim() ||
      !selectedChat
    )
      return;

    const newMessage: Message = {
      id: Date.now(),
      sender:
        currentUser?.instagram ||
        currentUser?.firstName ||
        "user",
      receiver: selectedChat,
      text: messageText,
      createdAt: "now",
    };

    setMessages((prev) => [
      ...prev,
      newMessage,
    ]);

    setMessageText("");
  };

  const inputClass =
    "w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-white transition";

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? "bg-black text-white"
          : "bg-white text-black"
      }`}
    >
      {/* LOGIN */}
      {page === "login" && (
        <div className="max-w-md mx-auto pt-32 px-4">
          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
            <h1 className="text-5xl font-black text-center mb-8">
              Threads
            </h1>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Email"
                value={loginEmail}
                onChange={(e) =>
                  setLoginEmail(
                    e.target.value
                  )
                }
                className={inputClass}
              />

              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) =>
                  setLoginPassword(
                    e.target.value
                  )
                }
                className={inputClass}
              />

              {loginError && (
                <p className="text-red-400">
                  {loginError}
                </p>
              )}

              <button
                onClick={handleLogin}
                className="w-full bg-white text-black py-3 rounded-xl font-bold"
              >
                {loading
                  ? "Loading..."
                  : "Login"}
              </button>
            </div>

            <p className="text-center text-zinc-500 mt-6">
              No account?{" "}
              <button
                onClick={() =>
                  setPage("register")
                }
                className="text-white"
              >
                Register
              </button>
            </p>
          </div>
        </div>
      )}

      {/* REGISTER */}
      {page === "register" && (
        <div className="max-w-md mx-auto pt-16 px-4">
          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
            <h1 className="text-5xl font-black text-center mb-8">
              Threads
            </h1>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="First Name"
                value={regFirst}
                onChange={(e) =>
                  setRegFirst(
                    e.target.value
                  )
                }
                className={inputClass}
              />

              <input
                type="text"
                placeholder="Last Name"
                value={regLast}
                onChange={(e) =>
                  setRegLast(
                    e.target.value
                  )
                }
                className={inputClass}
              />

              <input
                type="email"
                placeholder="Email"
                value={regEmail}
                onChange={(e) =>
                  setRegEmail(
                    e.target.value
                  )
                }
                className={inputClass}
              />

              <input
                type="password"
                placeholder="Password"
                value={regPassword}
                onChange={(e) =>
                  setRegPassword(
                    e.target.value
                  )
                }
                className={inputClass}
              />

              <input
                type="text"
                placeholder="Username"
                value={regInstagram}
                onChange={(e) =>
                  setRegInstagram(
                    e.target.value
                  )
                }
                className={inputClass}
              />

              <input
                type="text"
                placeholder="Avatar URL"
                value={regAvatar}
                onChange={(e) =>
                  setRegAvatar(
                    e.target.value
                  )
                }
                className={inputClass}
              />

              <textarea
                placeholder="Bio..."
                value={regBio}
                onChange={(e) =>
                  setRegBio(
                    e.target.value
                  )
                }
                className={`${inputClass} h-28 resize-none`}
              />

              {regError && (
                <p className="text-red-400">
                  {regError}
                </p>
              )}

              <button
                onClick={handleRegister}
                className="w-full bg-white text-black py-3 rounded-xl font-bold"
              >
                {loading
                  ? "Creating..."
                  : "Create Account"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* APP */}
      {page === "profile" &&
        currentUser && (
          <div className="flex">
            {/* SIDEBAR */}
            <div className="w-72 min-h-screen bg-zinc-950 border-r border-zinc-800 p-5 fixed left-0 top-0">
              <h1 className="text-5xl font-black mb-10">
                Threads
              </h1>

              <div className="flex flex-col gap-3">
                {[
                  "foryou",
                  "search",
                  "messages",
                  "activity",
                  "profile",
                ].map((tab) => (
                  <button
                    key={tab}
                    onClick={() =>
                      setSelectedTab(tab)
                    }
                    className={`p-4 rounded-2xl text-left capitalize transition ${
                      selectedTab === tab
                        ? "bg-white text-black"
                        : "bg-zinc-900 hover:bg-zinc-800"
                    }`}
                  >
                    {tab}
                  </button>
                ))}

                <button
                  onClick={() =>
                    setDarkMode(!darkMode)
                  }
                  className="bg-zinc-800 p-4 rounded-2xl text-left"
                >
                  {darkMode
                    ? "☀️ Light Mode"
                    : "🌙 Dark Mode"}
                </button>

                <button
                  onClick={handleLogout}
                  className="bg-red-500/10 text-red-400 p-4 rounded-2xl text-left"
                >
                  Logout
                </button>
              </div>
            </div>

            {/* CONTENT */}
            <div className="ml-72 flex-1 p-6">
              {/* FEED */}
              {selectedTab ===
                "foryou" && (
                <div className="space-y-5">
                  {posts.map((post) => {
                    const liked =
                      post.likedBy.includes(
                        currentUser.id
                      );

                    return (
                      <div
                        key={post.id}
                        className="bg-zinc-900 rounded-3xl border border-zinc-800 p-5"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="flex items-center gap-3 cursor-pointer"
                            onClick={() =>
                              setViewProfile(
                                post
                              )
                            }
                          >
                            <img
                              src={
                                post.avatar ||
                                "https://i.pravatar.cc/150"
                              }
                              className="w-14 h-14 rounded-full"
                            />

                            <div>
                              <h2 className="font-bold text-lg">
                                {post.author}
                              </h2>

                              <p className="text-zinc-500">
                                @{post.username}
                              </p>
                            </div>
                          </div>

                          <p className="text-zinc-500 text-sm">
                            {post.createdAt}
                          </p>
                        </div>

                        <p className="mb-5 text-lg">
                          {post.text}
                        </p>

                        {post.image && (
                          <img
                            src={post.image}
                            className="w-full h-[400px] object-cover rounded-2xl mb-5"
                          />
                        )}

                        <div className="flex items-center gap-6 mb-5">
                          <button
                            onClick={() =>
                              handleLike(
                                post.id
                              )
                            }
                            className={`text-3xl ${
                              liked
                                ? "text-red-500"
                                : "text-zinc-500"
                            }`}
                          >
                            ♥
                          </button>

                          <p>
                            {post.likes} likes
                          </p>

                          <p>
                            {
                              post.comments
                                .length
                            }{" "}
                            comments
                          </p>
                        </div>

                        {/* COMMENTS */}
                        <div className="space-y-3">
                          {post.comments.map(
                            (comment) => (
                              <div
                                key={
                                  comment.id
                                }
                                className="bg-zinc-800 rounded-2xl p-3"
                              >
                                <p className="text-zinc-400 text-sm">
                                  @
                                  {
                                    comment.username
                                  }
                                </p>

                                <p>
                                  {
                                    comment.text
                                  }
                                </p>
                              </div>
                            )
                          )}
                        </div>

                        {/* ADD COMMENT */}
                        <div className="flex gap-2 mt-4">
                          <input
                            type="text"
                            placeholder="Write comment..."
                            value={
                              commentInputs[
                                post.id
                              ] || ""
                            }
                            onChange={(
                              e
                            ) =>
                              setCommentInputs(
                                {
                                  ...commentInputs,
                                  [post.id]:
                                    e
                                      .target
                                      .value,
                                }
                              )
                            }
                            className="flex-1 bg-zinc-800 rounded-xl px-4 py-3 outline-none"
                          />

                          <button
                            onClick={() =>
                              handleComment(
                                post.id
                              )
                            }
                            className="bg-white text-black px-5 rounded-xl font-bold"
                          >
                            Reply
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* SEARCH */}
              {selectedTab ===
                "search" && (
                <div className="bg-zinc-900 rounded-3xl p-6 border border-zinc-800">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) =>
                      setSearch(
                        e.target.value
                      )
                    }
                    className="w-full bg-zinc-800 rounded-xl p-4 outline-none"
                  />

                  <div className="mt-5 space-y-3">
                    {people
                      .filter((person) =>
                        person.name
                          .toLowerCase()
                          .includes(
                            search.toLowerCase()
                          )
                      )
                      .map((person) => {
                        const following =
                          currentUser.following.includes(
                            person.username
                          );

                        return (
                          <div
                            key={
                              person.username
                            }
                            className="bg-zinc-800 rounded-2xl p-4 flex items-center justify-between"
                          >
                            <div
                              onClick={() =>
                                setViewProfile(
                                  person
                                )
                              }
                              className="flex items-center gap-4 cursor-pointer"
                            >
                              <img
                                src={
                                  person.avatar
                                }
                                className="w-14 h-14 rounded-full"
                              />

                              <div>
                                <h2 className="font-bold">
                                  {
                                    person.name
                                  }
                                </h2>

                                <p className="text-zinc-500">
                                  @
                                  {
                                    person.username
                                  }
                                </p>
                              </div>
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={() =>
                                  handleFollow(
                                    person.username
                                  )
                                }
                                className={`px-5 py-2 rounded-xl font-bold ${
                                  following
                                    ? "bg-zinc-700"
                                    : "bg-white text-black"
                                }`}
                              >
                                {following
                                  ? "Following"
                                  : "Follow"}
                              </button>

                              <button
                                onClick={() => {
                                  setSelectedTab(
                                    "messages"
                                  );
                                  setSelectedChat(
                                    person.username
                                  );
                                }}
                                className="bg-blue-500 px-5 py-2 rounded-xl font-bold"
                              >
                                Message
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* PROFILE */}
              {selectedTab ===
                "profile" && (
                <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">
                  <div className="flex items-center gap-5">
                    <img
                      src={
                        currentUser.avatar ||
                        "https://i.pravatar.cc/150"
                      }
                      className="w-28 h-28 rounded-full border-4 border-white"
                    />

                    <div>
                      <h1 className="text-3xl font-bold">
                        {
                          currentUser.firstName
                        }{" "}
                        {
                          currentUser.lastName
                        }
                      </h1>

                      <p className="text-zinc-500">
                        @
                        {currentUser.instagram ||
                          "user"}
                      </p>

                      <p className="mt-3">
                        {currentUser.bio}
                      </p>

                      <div className="flex gap-6 mt-4">
                        <p>
                          Following:{" "}
                          {
                            currentUser
                              .following
                              .length
                          }
                        </p>

                        <p>
                          Followers:{" "}
                          {
                            currentUser
                              .followers
                              .length
                          }
                        </p>
                      </div>

                      {/* FOLLOWING */}
                      <div className="mt-6">
                        <h2 className="font-bold text-xl mb-3">
                          Following
                        </h2>

                        <div className="flex flex-wrap gap-3">
                          {currentUser.following.map(
                            (user) => (
                              <div
                                key={user}
                                className="bg-zinc-800 px-4 py-2 rounded-xl"
                              >
                                @{user}
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* MESSAGES */}
              {selectedTab ===
                "messages" && (
                <div className="grid grid-cols-3 gap-5">
                  {/* USERS */}
                  <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-4">
                    <h1 className="text-2xl font-bold mb-4">
                      Chats
                    </h1>

                    <div className="space-y-2">
                      {people.map((person) => (
                        <button
                          key={person.username}
                          onClick={() =>
                            setSelectedChat(
                              person.username
                            )
                          }
                          className={`w-full flex items-center gap-3 p-3 rounded-2xl ${
                            selectedChat ===
                            person.username
                              ? "bg-white text-black"
                              : "bg-zinc-800"
                          }`}
                        >
                          <img
                            src={
                              person.avatar
                            }
                            className="w-12 h-12 rounded-full"
                          />

                          <div className="text-left">
                            <p className="font-bold">
                              {
                                person.name
                              }
                            </p>

                            <p className="text-sm">
                              @
                              {
                                person.username
                              }
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* CHAT */}
                  <div className="col-span-2 bg-zinc-900 rounded-3xl border border-zinc-800 p-6 flex flex-col h-[700px]">
                    <h1 className="text-2xl font-bold mb-5">
                      {selectedChat
                        ? `@${selectedChat}`
                        : "Select chat"}
                    </h1>

                    <div className="flex-1 overflow-y-auto space-y-3">
                      {messages
                        .filter(
                          (msg) =>
                            msg.receiver ===
                              selectedChat ||
                            msg.sender ===
                              selectedChat
                        )
                        .map((msg) => (
                          <div
                            key={msg.id}
                            className={`max-w-[70%] p-4 rounded-2xl ${
                              msg.sender ===
                              currentUser.instagram
                                ? "bg-white text-black ml-auto"
                                : "bg-zinc-800"
                            }`}
                          >
                            <p>
                              {msg.text}
                            </p>

                            <p className="text-xs mt-2 opacity-70">
                              {
                                msg.createdAt
                              }
                            </p>
                          </div>
                        ))}
                    </div>

                    {/* SEND */}
                    <div className="flex gap-2 mt-5">
                      <input
                        type="text"
                        placeholder="Write message..."
                        value={messageText}
                        onChange={(e) =>
                          setMessageText(
                            e.target.value
                          )
                        }
                        className="flex-1 bg-zinc-800 rounded-xl px-4 py-3 outline-none"
                      />

                      <button
                        onClick={
                          sendMessage
                        }
                        className="bg-white text-black px-6 rounded-xl font-bold"
                      >
                        Send
                      </button>

                      <button className="bg-green-500 px-6 rounded-xl font-bold">
                        📞
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ACTIVITY */}
              {selectedTab ===
                "activity" && (
                <div className="bg-zinc-900 rounded-3xl border border-zinc-800 p-8">
                  <h1 className="text-3xl font-bold mb-5">
                    Activity
                  </h1>

                  <div className="space-y-3">
                    {notifications.map(
                      (item) => (
                        <div
                          key={item.id}
                          className="bg-zinc-800 rounded-2xl p-4"
                        >
                          {item.text}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* FLOAT BUTTON */}
            <button
              onClick={() =>
                setShowPostModal(true)
              }
              className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-white text-black text-5xl"
            >
              +
            </button>

            {/* POST MODAL */}
            {showPostModal && (
              <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 w-full max-w-xl">
                  <h1 className="text-3xl font-bold mb-5">
                    Create Post
                  </h1>

                  <textarea
                    value={postText}
                    onChange={(e) =>
                      setPostText(
                        e.target.value
                      )
                    }
                    placeholder="What are you thinking?"
                    className="w-full h-40 bg-zinc-800 rounded-2xl p-4 outline-none resize-none"
                  />

                  <input
                    type="text"
                    placeholder="Image URL..."
                    value={postImage}
                    onChange={(e) =>
                      setPostImage(
                        e.target.value
                      )
                    }
                    className="w-full mt-4 bg-zinc-800 rounded-xl px-4 py-3 outline-none"
                  />

                  <div className="flex justify-end gap-3 mt-5">
                    <button
                      onClick={() =>
                        setShowPostModal(
                          false
                        )
                      }
                      className="bg-zinc-700 px-5 py-3 rounded-xl"
                    >
                      Cancel
                    </button>

                    <button
                      onClick={createPost}
                      className="bg-white text-black px-5 py-3 rounded-xl font-bold"
                    >
                      Post
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW PROFILE MODAL */}
            {viewProfile && (
              <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                <div className="bg-zinc-900 rounded-3xl p-8 w-full max-w-lg border border-zinc-800 relative">
                  <button
                    onClick={() =>
                      setViewProfile(null)
                    }
                    className="absolute top-4 right-4 text-2xl"
                  >
                    ✕
                  </button>

                  <div className="flex flex-col items-center text-center">
                    <img
                      src={
                        viewProfile.avatar
                      }
                      className="w-32 h-32 rounded-full mb-5 border-4 border-white"
                    />

                    <h1 className="text-3xl font-bold">
                      {viewProfile.name ||
                        viewProfile.author}
                    </h1>

                    <p className="text-zinc-500 mt-2">
                      @
                      {
                        viewProfile.username
                      }
                    </p>

                    <button
                      onClick={() =>
                        handleFollow(
                          viewProfile.username
                        )
                      }
                      className="mt-6 bg-white text-black px-6 py-3 rounded-2xl font-bold"
                    >
                      Follow
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
    </div>
  );
}
