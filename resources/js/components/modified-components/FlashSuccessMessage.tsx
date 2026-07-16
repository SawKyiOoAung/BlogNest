import { useEffect, useState } from "react";

type FlashSuccessProps = {
    message: string;
}

export default function FlashSucessMessage ({message} : FlashSuccessProps) {
    const [visible, setVisible] = useState(!!message);

    useEffect(() => {
        if (!message) return;

        setVisible(true);

        const timer = setTimeout(() => {
            setVisible(false);
        }, 4000); // 4 seconds

        return () => clearTimeout(timer);
    }, [message]);

    if (!visible || !message) return null;

    return (
        <div className="mb-4 rounded-lg border border-green-500 bg-green-50 p-3 text-sm text-green-700">
            {message}
        </div>

        // <div className="fixed top-6 right-6 z-50">
        //     <div className="flex items-center gap-3 rounded-lg border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700 shadow-lg">
        //         {/* <span>✅</span> */}
        //         <span>{message}</span>

        //         {/* <button
        //             onClick={() => setVisible(false)}
        //             className="ml-2 font-bold text-green-700"
        //         >
        //             ✕
        //         </button> */}
        //     </div>
        // </div>
    );
}