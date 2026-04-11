import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { blog_data } from "../assets/assets";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const navigate = useNavigate();

    const [token, setToken] = useState(null);
    const [blogs, setBlogs] = useState(blog_data);
    const [input, setInput] = useState("");

    const fetchBlogs = async () => {
    try {
        const { data } = await axios.get("/api/blog/all");

        if (data.success) {
            setBlogs((prev) => [...prev, ...data.blogs]); // ✅ append safely
        } else {
            toast.error(data.message);
        }
    } catch (error) {
        toast.error(error.message);
    }
};

    useEffect(() => {
        fetchBlogs();
        const token = localStorage.getItem("token");
        if (token) {
            setToken(token);
            axios.defaults.headers.common["Authorization"] = `${token}`;
        }
    }, []);

    const value = {
        axios,
        navigate,
        token,
        setToken,
        blogs,
        setBlogs,
        input,
        setInput,
        fetchBlogs,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
    return useContext(AppContext);
};
