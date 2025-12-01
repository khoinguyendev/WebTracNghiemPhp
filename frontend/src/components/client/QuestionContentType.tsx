import type { Question } from "@/types/question";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";
import ModalImage from "../modal/ModalImage";

export function formatType(type: string) {
    switch (type) {
        case "multiple_choice":
            return "Multiple Choice";
        case "multi_answer":
            return "Multiple Answer";
        case "fill_blank":
            return "Fill in the Blank";
        case "matching":
            return "Matching";
        default:
            return type;
    }
}
export function renderContent(q: Question) {
    switch (q.contentType) {
        case "image":
            return (
                <div className="grid min-h-[140px] w-full place-items-center overflow-x-scroll rounded-lg p-6 lg:overflow-visible">
                    <img
                        className="object-fill object-center rounded-lg h-96"
                        src={q.content}
                        alt="question image"
                    />
                    <ImageRender link={q.content}/>
                </div>
              
            )

        case "mp3":
            return (
                // <audio controls className="mt-2 w-full">
                //     <source src={q.content} type="audio/mpeg" />
                //     Trình duyệt của bạn không hỗ trợ audio.
                // </audio>
                <AudioPlayer link={q.content}/>
            )

        case "docx":
            return (
                <div className="mt-1 text-base font-semibold break-words">
                    {q.content}
                </div>
            )

        default:
            return (
                <div className="mt-1 text-base font-semibold break-words">
                    {q.content}
                </div>
            )
    }
}

function AudioPlayer({link}:{link:string}) {
    
  
    const [audioUrl, setAudioUrl] = useState(link);
  
    const reloadAudio = () => {
      // thêm query param để bypass cache
      setAudioUrl(`${link}?t=${Date.now()}`);
    };
  
    return (
      <div className="flex items-center gap-2">
        <audio key={audioUrl} controls className="mt-2 w-full">
          <source src={audioUrl} type="audio/mpeg" />
          Trình duyệt của bạn không hỗ trợ audio.
        </audio>
  
       <div >
       <button
       title="Tải lại nếu lỗi"
          onClick={reloadAudio}
          className="px-2 py-2 rounded bg-black text-white text-sm cursor-pointer"
        >
        <RefreshCcw />
        </button>
       </div>
      </div>
    );
  }

  function ImageRender({link}:{link:string}){
    return <ModalImage link={link}/>
  }