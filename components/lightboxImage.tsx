import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import { useState } from "react";
import "yet-another-react-lightbox/styles.css";

export const LightboxImage = (props: { src: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      onClick={() => setIsOpen(true)}
      className="cursor-pointer"
    >
      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        slides={[{ src: props.src }]}
        carousel={{ finite: true }}
        render={{
          buttonPrev: () => null,
          buttonNext: () => null,
        }}
      />
      <Image
        className="super-shadow"
        alt=""
        width={2680 / 4}
        height={1720 / 4}
        src={props.src}
      />
    </div>
  );
};
