import { useEffect, useState } from "react";
import { CommentItem } from './CommentItem';
import RequestApi from '../../../service/requestAPI/requestAPI';
import { toast } from 'react-toastify';
import { getCookie } from '../../../ultis/authUntil'
import './comment.scss'

const token = getCookie("token")

export default function CommentSection({ songId, userId }) {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");

    const fetchComments = async () => {
        const res = await RequestApi({
            pathParams: `/comment/song/${songId}`,
            methodParams: 'GET',
            headersParams: token ? { Authorization: `Bearer ${token}` } : {},
        });

        if (res?.status === 0 && res.data) {
            setComments(res.data);
        } else {
            toast.error("Lỗi khi tải bình luận!");
        }
    };

    useEffect(() => {
        fetchComments();
    }, [songId]);

    const handlePostComment = async () => {
        if (!newComment.trim()) return;

        if (!userId) {
            toast.warning("Vui lòng đăng nhập để bình luận.");
            return;
        }

        const res = await RequestApi({
            pathParams: `/comment/add`,
            methodParams: 'POST',
            dataParams: {
                songId,
                userId,
                content: newComment,
                parentCommentId: null
            }
        });

        if (res?.status === 0) {
            toast.success("Bình luận đã được gửi!");
            setNewComment("");
            fetchComments();
        } else {
            toast.error(`Thêm bình luận thất bại: ${res?.message || "Lỗi không xác định"}`);
        }
    };

    const handleUpdateComment = async (commentId, newContent) => {
        const res = await RequestApi({
            pathParams: `/comment/update/${commentId}`,
            methodParams: 'PUT',
            dataParams: {
                content: newContent
            }
        });

        if (res?.status === 0) {
            toast.success("Cập nhật bình luận thành công!");
            fetchComments();
        } else {
            toast.error(`Cập nhật bình luận thất bại: ${res?.message || "Lỗi không xác định"}`);
        }
    };

    const handleDeleteComment = async (commentId) => {
        const res = await RequestApi({
            pathParams: `/comment/delete/${commentId}`,
            methodParams: 'DELETE'
        });

        if (res?.status === 0) {
            toast.success("Xóa bình luận thành công!");
            fetchComments();
        } else {
            toast.error(`Xóa bình luận thất bại: ${res?.message || "Lỗi không xác định"}`);
        }
    };

    return (
        <div className="tw-mt-8">
            <h2 className="tw-text-lg tw-font-bold tw-text-orange-500 tw-border-l-4 tw-border-orange-500 tw-pl-2 tw-mb-3">
                BÌNH LUẬN
            </h2>

            {userId ? (
                <div className="tw-mb-6">
                    <textarea
                        rows={3}
                        placeholder="Viết bình luận..."
                        className="comment-textarea"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                    />

                    <button
                        className="tw-mt-2 tw-bg-orange-500 tw-text-white tw-px-4 tw-py-2 tw-rounded-md hover:tw-bg-orange-600"
                        onClick={handlePostComment}
                    >
                        Gửi bình luận
                    </button>
                </div>
            ) : (
                <div className="tw-mb-6 tw-text-gray-600">
                    <p>
                        <span className="tw-text-orange-500 font-semibold">Bạn cần đăng nhập để gửi bình luận.</span>
                    </p>
                </div>
            )}

            <div className="tw-space-y-6">
                {comments.map(comment => (
                    <CommentItem
                        key={comment.id}
                        comment={comment}
                        userId={userId}
                        songId={songId}
                        reload={fetchComments}
                        onUpdate={handleUpdateComment}
                        onDelete={handleDeleteComment}
                    />
                ))}
            </div>
        </div>
    );
}
