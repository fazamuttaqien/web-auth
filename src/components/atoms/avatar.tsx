import { BaseAvatar, AvatarFallback, AvatarImage } from '../ui/base-avatar';

interface AvatarProps {
  imageSrc?: string;
}

const Avatar = ({ imageSrc = 'https://github.com/shadcn.png' }: AvatarProps) => {
  return (
    <BaseAvatar>
      <AvatarImage src={imageSrc} />
      <AvatarFallback>CN</AvatarFallback>
    </BaseAvatar>
  );
};

export default Avatar;
