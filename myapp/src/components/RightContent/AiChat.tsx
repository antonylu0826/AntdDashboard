import {
  MessageOutlined,
  ReloadOutlined,
  RobotOutlined,
  SendOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { request } from '@umijs/max';
import { Avatar, Button, Drawer, Input, List, Space, Tooltip } from 'antd';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
}

const markdownContent = `👋 您好,我是多啦 B 夢.今天我可以為您做些什麼?`;

const initialMessages: Message[] = [
  {
    id: 1,
    text: markdownContent,
    sender: 'ai',
  },
];

const generateSessionId = () => Math.random().toString(36).substring(2);

const AiChat: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [sessionId, setSessionId] = useState(generateSessionId);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [loading, setLoading] = useState(false);
  const [width, setWidth] = useState(400);
  const [isDragging, setIsDragging] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging) {
        const newWidth = window.innerWidth - e.clientX;
        if (newWidth > 300 && newWidth < 1000) {
          setWidth(newWidth);
        }
      }
    },
    [isDragging],
  );

  useEffect(() => {
    if (isDragging) {
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'col-resize';
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.body.style.userSelect = '';
      document.body.style.cursor = '';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const handleReset = () => {
    setSessionId(generateSessionId());
    setMessages(initialMessages);
  };

  const handleSend = async () => {
    if (inputValue.trim() === '' || loading) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    try {
      const response = await request(
        'http://localhost:5678/webhook/42ca978b-e5dd-4150-ad61-8aaf3fd99bae/chat',
        {
          method: 'POST',
          data: { message: inputValue, sessionId: sessionId },
        },
      );

      const aiResponse: Message = {
        id: Date.now(),
        text: response.output || '抱歉，我沒有得到有效的回覆。',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      const errorMessage: Message = {
        id: Date.now(),
        text: '連線失敗，請檢查您的 n8n 服務是否正常運作。',
        sender: 'ai',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          height: '48px',
          marginLeft: '8px',
          cursor: 'pointer',
          alignItems: 'center',
          fontSize: '18px',
        }}
        onClick={showDrawer}
      >
        <MessageOutlined />
      </div>
      <Drawer
        title="AI Chat"
        placement="right"
        onClose={onClose}
        open={open}
        width={width}
        mask={false}
        styles={{ body: { padding: 0, display: 'flex', flexDirection: 'column' } }}
        style={{ position: 'relative' }}
        extra={
          <Tooltip title="重置對話">
            <Button type="text" icon={<ReloadOutlined />} onClick={handleReset} />
          </Tooltip>
        }
      >
        <div
          onMouseDown={handleMouseDown}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '5px',
            height: '100%',
            cursor: 'col-resize',
            zIndex: 1,
          }}
        />
        <div ref={chatContainerRef} style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          <List
            dataSource={messages}
            style={{ margin: '0 -8px' }}
            renderItem={(item) => (
              <List.Item
                style={{
                  border: 'none',
                  padding: '8px 0',
                }}
              >
                <Space
                  direction="horizontal"
                  align="start"
                  reverse={item.sender === 'user' ? true : undefined}
                  style={{ width: '100%', justifyContent: item.sender === 'user' ? 'flex-end' : 'flex-start' }}
                >
                  <Avatar
                    icon={item.sender === 'user' ? <UserOutlined /> : <RobotOutlined />}
                  />
                  <div
                    style={{
                      background: item.sender === 'user' ? '#1890ff' : '#f0f0f0',
                      color: item.sender === 'user' ? 'white' : 'black',
                      padding: '8px 12px',
                      borderRadius: '12px',
                      maxWidth: '100%',
                    }}
                  >
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      linkTarget="_blank"
                      components={{
                        p: ({ node, ...props }) => <p style={{ margin: 0 }} {...props} />,
                        img: ({ node, ...props }) => <img style={{ maxWidth: '100%' }} {...props} />,
                      }}
                    >
                      {item.text}
                    </ReactMarkdown>
                  </div>
                </Space>
              </List.Item>
            )}
          />
          {loading && (
            <List.Item
              style={{
                justifyContent: 'flex-start',
                border: 'none',
                padding: '8px 0',
                margin: '0 -8px',
              }}
            >
              <Space direction="horizontal" align="start" style={{ width: '100%' }}>
                <Avatar icon={<RobotOutlined />} />
                <div
                  style={{
                    background: '#f0f0f0',
                    color: 'black',
                    padding: '8px 12px',
                    borderRadius: '12px',
                    maxWidth: '100%',
                  }}
                >
                  正在輸入...
                </div>
              </Space>
            </List.Item>
          )}
        </div>
        <div style={{ padding: '16px', borderTop: '1px solid #f0f0f0' }}>
          <Space.Compact style={{ width: '100%' }}>
            <Input.TextArea
              autoSize={{ minRows: 1, maxRows: 4 }}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onPressEnter={(e) => {
                if (!e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="請輸入您的訊息..."
              disabled={loading}
            />
            <Button
              type="primary"
              icon={<SendOutlined />}
              onClick={handleSend}
              loading={loading}
            />
          </Space.Compact>
        </div>
      </Drawer>
    </>
  );
};

export default AiChat;