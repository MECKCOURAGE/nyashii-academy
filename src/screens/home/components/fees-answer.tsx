"use client";

import BeginnersPrice from "@/components/ui/beginners-price";
import SpotsLeft from "@/components/ui/spots-left";
import { discountSentence, otherFeesSentence } from "@/data/faq";
import { useSpots } from "@/hooks/use-spots";

/**
 * The FAQ's answer to "How much is it and is there a discount?", written with the live price.
 * While discounted spots are open it shows the full fee crossed out beside the discount price
 * and how many spots are left; once they are gone it gives the full fee and says so.
 */
export default function FeesAnswer() {
  const { open, total } = useSpots();

  if (!open) {
    return (
      <>
        Beginners is <BeginnersPrice />. All {total} discounted spots have been taken. {otherFeesSentence}
      </>
    );
  }

  return (
    <>
      Beginners is <BeginnersPrice count="none" /> (<SpotsLeft />), and {discountSentence}. {otherFeesSentence}
    </>
  );
}
