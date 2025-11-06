
import imgs from "./assets/img.png";
import "./App.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faMobileAlt,
  faBullhorn,
  faCloud,
  faChalkboardTeacher,
  faHeadset,
  faPenNib,
  faChartLine,
} from "@fortawesome/free-solid-svg-icons";

function App() {
  return (
    <>
      <div className="max-w-[850px]  mx-auto flex flex-col sm:flex-row gap-x-[12px] ">
        <div className="overflow-hidden">
          <img
            className="rounded-2xl hover:scale-125 duration-1000 w-full"
            src={imgs}
            alt=""
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold">
            Empowering Careers with India’s Leading IT Training Institute
          </h1>
          <p className="text-[14px] py-[10px]">
            At WsCube Tech, we are India’s most-trusted IT training institute
            and software development company. Headquartered in Jodhpur
            (Rajasthan), we are committed to helping students and professionals
            skill, reskill, and upskill in today’s fast-evolving technology
            landscape
          </p>
          {/* <p className="text-[14px] py-[10px]">
  WsCube Tech is the leading IT training institute and software development company in India.
With headquarters in Jodhpur (Rajasthan), we are on a mission to skill, reskill, and upskill
individuals in the ever-evolving technology domains.
</p>
<p className="text-[14px] py-[10px]">
  WsCube Tech is the leading IT training institute and software development company in India.
With headquarters in Jodhpur (Rajasthan), we are on a mission to skill, reskill, and upskill
individuals in the ever-evolving technology domains.
</p> */}
        </div>
      </div>

      <div className="max-w-[850px]  mx-auto ">
        <h1 className="text-black font-bold text-xl pb-[20px]">
          Feature Products
        </h1>
      </div>
      <div className="max-w-[850px]  mx-auto grid md:grid-cols-4 sm:grid-cols-3 gap-[8px]">
        <div className="items-center  border-transparent rounded-[8px] shadow-lg ">
          <div className="overflow-hidden ">
            <img
              src="https://imgs.search.brave.com/PcO_8AaqdYZU5UlohO0DhP00L25ae96JTGReCEBGWys/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS12ZWN0b3Iv/bW9iaWxlLW1hcmtl/dGluZy1pc29tZXRy/aWMtc3R5bGVfMjMt/MjE0ODg5Njc4NS5q/cGc_c2VtdD1haXNf/aHlicmlkJnc9NzQw/JnE9ODA"
              alt=""
              className="rounded-[8px] hover:scale-125  duration-500"
            />
          </div>
          <div>
            <h2 className="text-[14px] font-medium ">
              Full Stack Web Development
            </h2>
            <h2 className="text-[10px] p-1 text-gray-400 font-medium ">
              Master front-end and back-end technologies to build modern web
              applications.
            </h2>
            <h3 className="py-2 text-[10px] ">RS 25000 /</h3>
          </div>
        </div>
        <div className="items-center border-[1px] border-transparent rounded-[8px] shadow-lg ">
          <div className="overflow-hidden ">
            <img
              src="https://imgs.search.brave.com/gwQKywTSczaUPlCLeJw8dyfiwhM-UrRIILm1bWG_ZPk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTI1/NDU4NjE4My9waG90/by9zb2NpYWwtbWVk/aWEtaWxsdXN0cmF0/aW9uLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz0wVk94SWZ5/SjVIWG4wcXQ0eUhZ/LUYwMnE4S2lDc2dU/dm4tdWt0N2NkaHo4/PQ"
              alt=""
              className="rounded-[8px] hover:scale-125  duration-500"
            />
          </div>
          <div>
            <h2 className="text-[14px] font-medium ">Python Programming</h2>
            <h2 className="text-[10px] p-1 text-gray-400 font-medium ">
              From basics to advanced, become job-ready in Python development.
            </h2>
            <h3 className="py-2 text-[10px]">RS 8000 /</h3>
          </div>
        </div>
        <div className="items-center border-[1px] border-transparent rounded-[8px] shadow-lg">
          <div className="overflow-hidden ">
            <img
              src="https://imgs.search.brave.com/2niCGOzlZXm32CtwJJYdLUiQliK6RyK7q_Da_01-Q6g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1wc2Qvb25s/aW5lLW1hcmtldGlu/Zy1zb2NpYWwtbWVk/aWEtcHJvbW90aW9u/LWlsbHVzdHJhdGlv/bl8yMy0yMTUxOTg0/MjY0LmpwZz9zZW10/PWFpc19oeWJyaWQm/dz03NDAmcT04MA"
              alt=""
              className="rounded-[8px] hover:scale-125  duration-500"
            />
          </div>
          <div>
            <h2 className="text-[14px] font-medium ">Digital Marketing</h2>
            <h2 className="text-[10px] p-1 text-gray-400 font-medium ">
              Learn SEO, social media, Google Ads, and email marketing from
              industry experts.
            </h2>
            <h3 className="py-2 text-[10px]">RS 8000 /</h3>
          </div>
        </div>
        <div className="items-center border-[1px] border-transparent rounded-[8px] shadow-lg ">
          <div className="overflow-hidden ">
            <img
              src="https://imgs.search.brave.com/-r9xg8riWC21XZdqD1tyBTKqXT2FCr8pkGY5Bi0axlA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDY3/NjI0NjM0L3ZlY3Rv/ci9kaWdpdGFsLW1h/cmtldGluZy5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9U2dz/VkZKTWFiOENuQ3At/UHhIczYtbWtjUkxn/QldzbkdvSlRfOHV1/V0ZfUT0"
              alt=""
              className="rounded-[8px] hover:scale-125  duration-500"
            />
          </div>
          <div>
            <h2 className="text-[14px] font-medium ">
              Data Science & Machine Learning
            </h2>
            <h2 className="text-[10px] p-1 text-gray-400 font-medium ">
              Work with real datasets and AI tools to become a data scientist.
            </h2>
            <h3 className="py-2 text-[10px]">RS 3500 /</h3>
          </div>
        </div>
        <div className="items-center border-[1px] border-transparent rounded-[8px] shadow-lg ">
          <div className="overflow-hidden ">
            <img
              src="https://imgs.search.brave.com/JL6fpuGi80O-yRltZ5rHsKkbRvgDUoFQTpxrfADlpXk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS12ZWN0/b3IvZGlnaXRhbC1t/YXJrZXRpbmctY29u/Y2VwdC1kYXRhLWFu/YWx5c2lzLXNlby1w/cm9tb3Rpb25fMjU3/MzEyLTc2OC5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA"
              alt=""
              className="rounded-[8px] hover:scale-125  duration-500"
            />
          </div>
          <div>
            <h2 className="text-[14px] font-medium ">UI/UX Design</h2>
            <h2 className="text-[10px] text-gray-400 p-1 font-medium ">
              Design user-friendly and visually appealing digital experiences.
            </h2>
            <h3 className="py-2 text-[10px]">RS 8000 /</h3>
          </div>
        </div>
        <div className="items-center border-[1px] border-transparent rounded-[8px] shadow-lg ">
          <div className="overflow-hidden ">
            <img
              src="https://imgs.search.brave.com/o4GSj8jg5_7Km1VVpF8CxLts8xg5TCfX2Ng_VdeveWw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzEzL2U2/L2RjLzEzZTZkYzYw/OWEzM2I4OTdjZWJk/NTk1ZmZkODg5ZTE5/LmpwZw"
              alt=""
              className="rounded-[8px] hover:scale-125  duration-500"
            />
          </div>
          <div>
            <h2 className="text-[14px] font-medium ">
              Cybersecurity Solutions
            </h2>
            <h2 className="text-[10px] p-1 text-gray-400 font-medium ">
              Protect your business from cyber threats with our end-to-end
              security services, including vulnerability assessment, penetration
              testing, and data protection.
            </h2>
            <h3 className="py-2 text-[10px]">RS 18000 /</h3>
          </div>
        </div>
      </div>

      <div className="max-w-[850px] mx-auto ">
  <h1 className="text-black font-bold text-xl py-[20px]">Our Services</h1>
</div>

<div className="max-w-[850px] mx-auto grid lg:grid-cols-4 md:grid-cols-2 gap-[8px]">
  <div className="group shadow-lg py-[12px] hover:bg-blue-600 hover:text-white duration-1000 rounded-[12px] text-center">
    <FontAwesomeIcon icon={faCode} className="text-blue-600 group-hover:text-white text-2xl mb-2 animate-bounce" />
    <h2 className="text-[14px] font-medium">Web Development</h2>
    <h3 className="text-[10px] px-2">
      We build modern, responsive, and scalable websites tailored to your business needs.
    </h3>
  </div>

  <div className="group shadow-lg py-[12px] hover:bg-blue-600 hover:text-white duration-1000 rounded-[12px] text-center">
    <FontAwesomeIcon icon={faMobileAlt} className="text-blue-600 group-hover:text-white text-2xl mb-2 animate-bounce" />
    <h2 className="text-[14px] font-medium">App Development</h2>
    <h3 className="text-[10px] px-2">
      End-to-end mobile application development for Android & iOS platforms.
    </h3>
  </div>

  <div className="group shadow-lg py-[12px] hover:bg-blue-600 hover:text-white duration-1000 rounded-[12px] text-center">
    <FontAwesomeIcon icon={faBullhorn} className="text-blue-600 group-hover:text-white text-2xl mb-2 animate-bounce" />
    <h2 className="text-[14px] font-medium">Digital Marketing</h2>
    <h3 className="text-[10px] px-2">
      Drive traffic, boost sales, and grow your online presence with proven marketing strategies.
    </h3>
  </div>

  <div className="group shadow-lg py-[12px] hover:bg-blue-600 hover:text-white duration-1000 rounded-[12px] text-center">
    <FontAwesomeIcon icon={faCloud} className="text-blue-600 group-hover:text-white text-2xl mb-2 animate-bounce" />
    <h2 className="text-[14px] font-medium">Cloud Solutions</h2>
    <h3 className="text-[10px] px-2">
      Scalable and secure cloud-based applications and hosting services.
    </h3>
  </div>

  <div className="group shadow-lg py-[12px] hover:bg-blue-600 hover:text-white duration-1000 rounded-[12px] text-center">
    <FontAwesomeIcon icon={faChalkboardTeacher} className="text-blue-600 group-hover:text-white text-2xl mb-2 animate-bounce" />
    <h2 className="text-[14px] font-medium">Training Programs</h2>
    <h3 className="text-[10px] px-2">
      Expert-led IT courses designed to make you industry-ready.
    </h3>
  </div>

  <div className="group shadow-lg py-[12px] hover:bg-blue-600 hover:text-white duration-1000 rounded-[12px] text-center">
    <FontAwesomeIcon icon={faHeadset} className="text-blue-600 group-hover:text-white text-2xl mb-2 animate-bounce" />
    <h2 className="text-[14px] font-medium">Technical Support</h2>
    <h3 className="text-[10px] px-2">
      Dedicated 24/7 technical support to ensure your systems run smoothly.
    </h3>
  </div>

  <div className="group shadow-lg py-[12px] hover:bg-blue-600 hover:text-white duration-1000 rounded-[12px] text-center">
    <FontAwesomeIcon icon={faPenNib} className="text-blue-600 group-hover:text-white text-2xl mb-2 animate-bounce" />
    <h2 className="text-[14px] font-medium">Content Writing</h2>
    <h3 className="text-[10px] px-2">
      Professional content creation services to engage and convert your audience.
    </h3>
  </div>

  <div className="group shadow-lg py-[12px] hover:bg-blue-600 hover:text-white duration-1000 rounded-[12px] text-center">
    <FontAwesomeIcon icon={faChartLine} className="text-blue-600 group-hover:text-white text-2xl mb-2 animate-bounce" />
    <h2 className="text-[14px] font-medium">Sales & Growth Consulting</h2>
    <h3 className="text-[10px] px-2">
      Helping businesses strategize and scale through digital transformation.
    </h3>
  </div>
</div>
    </>
  );
}

export default App;
