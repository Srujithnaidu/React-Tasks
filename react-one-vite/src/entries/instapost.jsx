import { createRoot } from 'react-dom/client';
import InstaPost from '../Tasks/InstaPost/InstaPost';
import profileImage from '../assets/meSha.jpg';
import postImage from '../assets/biryani.avif';

createRoot(document.getElementById('root')).render(
  <InstaPost
    username="𝑺𝒓𝒖𝒋𝒊𝒕𝒉_𝒈"
    profileImage={profileImage}
    postImage={postImage}
    caption="Biryani cravings = Never-ending love! 😍🐓"
  />
);