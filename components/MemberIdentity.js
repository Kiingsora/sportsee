import Image from "next/image";
import { profile } from "@/data/mock.json";
import styles from "./MemberIdentity.module.css";

export const joinedOn = new Date(profile.createdAt).toLocaleDateString("fr-FR", {
  dateStyle: "long",
  timeZone: "UTC",
}).replace(/^1 /, "1er ");

export default function MemberIdentity() {
  return (
    <div className={styles.identity}>
      <Image src="/sophie.webp" width={104} height={117} alt="" loading="eager" />
      <div>
        <h1>{profile.firstName} {profile.lastName}</h1>
        <p>Membre depuis le {joinedOn}</p>
      </div>
    </div>
  );
}
