import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    build: {
        lib: {
            entry: "src/select.jsx",
            name: "hr-select",
            fileName: "hr-select",
        },
        rollupOptions: {
            external: ["react", "react-dom"], // pas inclure React dans le bundle
            output: {
                globals: {
                    react: "React",
                    "react-dom": "ReactDOM",
                },
            },
        },
    },
});
