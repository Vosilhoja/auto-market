import Image from "next/image";
import StarsPath from "../../_constants/StarsPath";

export default function Stars({
  rating,
  type,
}: {
  rating: string;
  type?: "filled" | "notFilled";
}) {
  const {
    notFilledCheckedStars,
    notFilledNotCheckedStars,
    filledCheckedStars,
    filledNotCheckedStars,
  } = StarsPath;
  const filledStars = Math.floor(+rating);

  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((_, index) => {
        return (
          <Image
            key={index}
            src={
              type === "filled"
                ? index < filledStars
                  ? filledCheckedStars
                  : filledNotCheckedStars
                : index < filledStars
                  ? notFilledCheckedStars
                  : notFilledNotCheckedStars
            }
            alt="star"
            width={16}
            height={16}
          />
        );
      })}
    </div>
  );
}
