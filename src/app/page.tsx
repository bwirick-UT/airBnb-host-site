import Image from "next/image";
import NavBar from "@/components/NavBar";
import SectionWrapper from "@/components/SectionWrapper";


export default function Home() {
  return (
    <>
    <NavBar></NavBar>
    <div className="filler">Filler Box for Slider</div>
    <SectionWrapper backgroundColor="#fff" id="welcome">
      <img></img>
      <h2>Welcome</h2>
      <h1>Sleepy Hollow Cottage</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat.</p>
    </SectionWrapper>
    <SectionWrapper backgroundColor="#fff" id="rules">
      <h2>Rules & Amenities</h2>
      <div>
        <h3>Rules</h3>
        <ul>
          <li>No Smoking</li>
          <li>No Pets</li>
        </ul>
        <h3>Amenities</h3>
        <ul>
          <li>Pool</li>[]
          <li>Laundry</li>
        </ul>
      </div>
    </SectionWrapper>
    <SectionWrapper backgroundColor="#fff" id="attractions">
      <h1>Nearby Attractions</h1>
    </SectionWrapper>
    <SectionWrapper backgroundColor="#fff" id="reviews">
      <h1>Reviews & Testimonials</h1>
    </SectionWrapper>
    </>
  );
}
