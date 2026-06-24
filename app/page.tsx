import SplitSlider from '@/components/SplitSlider';
import Preloader from '@/components/Preloader';

export default function Home() {
  return (
    <>
      <Preloader onComplete={() => {}} />
      <SplitSlider />
    </>
  );
}
