import { useParams, Navigate } from 'react-router-dom';
import storage from '../utils/storage';
import useAuth from '../hooks/useAuth';
import usePosts from '../hooks/usePosts';
import ProfileHeader from '../components/profile/ProfileHeader';
import PostCard from '../components/post/PostCard';

export function ProfilePage() {
  const { userId } = useParams();
  const { currentUser } = useAuth();
  const { getUserPublicPosts } = usePosts();

  const user = storage.getUsers().find((u) => u.id === userId);
  if (!user) {
    return <Navigate to="/404" replace />;
  }

  const posts = getUserPublicPosts(userId);
  const isOwner = currentUser?.id === userId;

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 space-y-6">
      <ProfileHeader user={user} isOwner={isOwner} />

      <div>
        <h2 className="mb-3 font-display text-lg font-semibold text-ink dark:text-ink-dark">Posts</h2>
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink/15 py-16 text-center text-sm text-ink/50 dark:border-white/10 dark:text-ink-dark/50">
            No public posts yet
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
