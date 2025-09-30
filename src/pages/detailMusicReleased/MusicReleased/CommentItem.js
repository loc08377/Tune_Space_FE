import { useState } from "react";
import { toast } from 'react-toastify';
import RequestApi from '../../../service/requestAPI/requestAPI';
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';
import './comment.scss'

export function CommentItem({ comment, level = 0, userId, songId, reload }) {
    const [showReplyForm, setShowReplyForm] = useState(false);
    const [replyContent, setReplyContent] = useState("");

    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(comment.content);

    const handleReply = async () => {
        if (!replyContent.trim()) return;

        if (!userId) {
            toast.warning("Vui lòng đăng nhập để trả lời bình luận.");
            return;
        }

        const res = await RequestApi({
            pathParams: `/comment/add`,
            methodParams: 'POST',
            dataParams: {
                songId,
                userId,
                content: replyContent,
                parentCommentId: comment.id
            }
        });

        if (res?.status === 0) {
            toast.success("Đã trả lời bình luận!");
            setReplyContent("");
            setShowReplyForm(false);
            reload();
        } else {
            toast.error(`Trả lời thất bại: ${res?.message || "Lỗi không xác định"}`);
        }
    };

    const handleEdit = async () => {
        if (!editContent.trim()) return;

        const res = await RequestApi({
            pathParams: `/comment/update/${comment.id}`,
            methodParams: 'PUT',
            dataParams: { content: editContent }
        });

        if (res?.status === 0) {
            toast.success("Cập nhật bình luận thành công!");
            setIsEditing(false);
            reload();
        } else {
            toast.error(`Cập nhật thất bại: ${res?.message || "Lỗi không xác định"}`);
        }
    };

    const handleDelete = () => {
        confirmAlert({
            title: 'Xác nhận xóa bình luận',
            message: 'Bạn có chắc muốn xóa bình luận này?',
            buttons: [
                {
                    label: 'Đồng ý',
                    onClick: async () => {
                        try {
                            const res = await RequestApi({
                                pathParams: `/comment/delete/${comment.id}`,
                                methodParams: 'DELETE'
                            });

                            if (res?.status === 0) {
                                toast.success("Xóa bình luận thành công!");
                                reload();
                            } else {
                                toast.error(`Xóa thất bại: ${res?.message || "Lỗi không xác định"}`);
                            }
                        } catch (err) {
                            console.error("Lỗi khi xóa bình luận:", err);
                            toast.error("Đã xảy ra lỗi khi xóa bình luận!");
                        }
                    }
                },
                {
                    label: 'Hủy'
                }
            ]
        });
    };

    return (
        <div className={`comment-item level-${level}`}>
            <div className="comment-box">
                <div className="hihi">
                    <div className="comment-username">{comment.userName}</div>
                    <div className="comment-date">
                        {new Date(comment.createDate).toLocaleString("vi-VN")}
                    </div>
                </div>


                {isEditing ? (
                    <textarea
                        rows={2}
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="comment-edit"
                    />
                ) : (
                    <div className="comment-content">{comment.content}</div>
                )}

                {userId && (
                    <div className="comment-actions">
                        <button
                            onClick={() => setShowReplyForm(!showReplyForm)}
                            className="btn-reply"
                        >
                            TRẢ LỜI
                        </button>

                        {comment.userId === userId && (
                            <>
                                {isEditing ? (
                                    <>
                                        <button className="btn-save" onClick={handleEdit}>
                                            LƯU
                                        </button>
                                        <button
                                            className="btn-cancel"
                                            onClick={() => {
                                                setIsEditing(false);
                                                setEditContent(comment.content);
                                            }}
                                        >
                                            HỦY
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button className="btn-edit" onClick={() => setIsEditing(true)}>
                                            SỬA
                                        </button>
                                        <button className="btn-delete" onClick={handleDelete}>
                                            XÓA
                                        </button>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                )}

                {userId && showReplyForm && (
                    <div className="reply-form">
                        <textarea
                            rows={2}
                            placeholder="Nhập trả lời..."
                            className="reply-textarea"
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                        />
                        <button className="btn-send" onClick={handleReply}>
                            Gửi trả lời
                        </button>
                    </div>
                )}
            </div>

            {comment.replies?.length > 0 && (
                <div className="comment-replies">
                    {comment.replies.map(reply => (
                        <CommentItem
                            key={reply.id}
                            comment={reply}
                            level={level + 1}
                            userId={userId}
                            songId={songId}
                            reload={reload}
                        />
                    ))}
                </div>
            )}
        </div>

    );
}
