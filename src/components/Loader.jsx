import { Loader2 } from "lucide-react";

function Loader() {
    return (
        <div className="flex flex-col items-center justify-center gap-3">
            <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
            <p className="text-slate-500 font-medium animate-pulse">Loading...</p>
        </div>
    );
}

export default Loader;