import featImg from "../assets/masthead-rp-main.jpg";

export default function Home({ title}) {
  return (
    <div className="container">
      <img
        className="img-feat"
        src={featImg}
        alt="RP"
      />

      <h1>{title}</h1>
      <p>
        If you’re eager to explore cutting-edge technologies and love tackling challenges, come join us at RP School of Infocomm (SOI). Here, we’ll help you uncover your technical potential and fuel your passion for innovative digital solutions. With six dynamic diploma programmes spanning diverse infocomm fields, we provide the perfect platform to kickstart your journey in the tech world.
      </p>
    </div>
  );
}
