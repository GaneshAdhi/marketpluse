import React, { useState, useRef, useEffect } from 'react';
import { getAiAssistantResponse, getDraftedEmail } from '../../services/geminiService';
import { Spinner } from '../shared/Spinner';
import { PaperAirplaneIcon, EnvelopeIcon } from '../shared/icons/Icons';
import type { ChatMessage, EmailDraft, View } from '../../types';
import { useAppContext } from '../../context/AppContext';

const AiAssistantView: React.FC = () => {
    const { addToast, setCurrentView, setSelectedAssetId, assets } = useAppContext();
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: Date.now(), sender: 'ai', text: 'Hello! How can I help you today? You can ask me to navigate, select an asset, or even draft an email.' }
    ]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading) return;

        const newUserMessage: ChatMessage = { id: Date.now(), sender: 'user', text: userInput };
        setMessages(prev => [...prev, newUserMessage]);
        const currentInput = userInput;
        setUserInput('');
        setIsLoading(true);

        try {
            const history = messages.map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'model',
                parts: [{ text: msg.text || '' }]
            })).slice(-10);

            const response = await getAiAssistantResponse(currentInput, history);
            
            if (response.functionCalls) {
                for (const funcCall of response.functionCalls) {
                    let systemMessageText = '';
                    if (funcCall.name === 'navigateTo') {
                        const { view } = funcCall.args;
                        if (['dashboard', 'trading', 'crm', 'tasks', 'ai', 'settings'].includes(view)) {
                            setCurrentView(view as View);
                            systemMessageText = `Action: Navigated to ${view} view.`;
                            addToast(`Navigated to ${view}`, 'info');
                        } else {
                            systemMessageText = `Error: Invalid view "${view}".`;
                        }
                    } else if (funcCall.name === 'selectAsset') {
                        const { assetSymbol } = funcCall.args;
                        const asset = assets.find(a => a.symbol.toUpperCase() === assetSymbol.toUpperCase());
                        if (asset) {
                            setSelectedAssetId(asset.id);
                            setCurrentView('trading');
                            systemMessageText = `Action: Navigated to Trading view and selected ${asset.name}.`;
                            addToast(`Selected ${asset.name}`, 'info');
                        } else {
                            systemMessageText = `Error: Asset "${assetSymbol}" not found.`;
                        }
                    } else if (funcCall.name === 'draftEmail') {
                        const { recipientName, goal } = funcCall.args;
                        setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'system', text: `Drafting an email to ${recipientName}...` }]);
                        const emailBody = await getDraftedEmail(recipientName, goal);
                        const emailDraftMessage: ChatMessage = {
                            id: Date.now() + 2,
                            sender: 'ai',
                            emailDraft: { recipientName, body: emailBody },
                        };
                        setMessages(prev => [...prev, emailDraftMessage]);
                        addToast('Email draft generated!', 'success');
                    }
                    if (systemMessageText) {
                       setMessages(prev => [...prev, { id: Date.now() + Math.random(), sender: 'system', text: systemMessageText }]);
                    }
                }
            } else if (response.text) {
                const aiResponse: ChatMessage = { id: Date.now() + 1, sender: 'ai', text: response.text };
                setMessages(prev => [...prev, aiResponse]);
            }

        } catch (error) {
            console.error(error);
            const errorMessage: ChatMessage = { id: Date.now() + 1, sender: 'ai', text: 'Sorry, I ran into an issue. Please try again.' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-800 rounded-lg shadow-lg h-full flex flex-col">
            <div className="flex-grow p-6 overflow-y-auto">
                <div className="space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id}>
                            {msg.sender === 'user' && (
                                <div className="flex justify-end">
                                    <div className="bg-indigo-600 text-white rounded-lg p-3 max-w-lg">
                                        <p>{msg.text}</p>
                                    </div>
                                </div>
                            )}
                            {msg.sender === 'ai' && (
                                <div className="flex justify-start">
                                    <div className="bg-gray-700 text-gray-200 rounded-lg p-3 max-w-lg">
                                        {msg.text && <p className="whitespace-pre-wrap">{msg.text}</p>}
                                        {msg.emailDraft && <EmailDraftCard draft={msg.emailDraft} />}
                                    </div>
                                </div>
                            )}
                            {msg.sender === 'system' && (
                                <div className="text-center text-sm text-gray-500 italic my-2">
                                    <p>{msg.text}</p>
                                </div>
                            )}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                           <div className="bg-gray-700 text-gray-200 rounded-lg p-3">
                                <Spinner />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            <div className="p-4 border-t border-gray-700 bg-gray-800">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-4">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder="Ask the AI to navigate, select an asset, or draft an email..."
                        disabled={isLoading}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-4 text-gray-200 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !userInput.trim()}
                        className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-200 flex-shrink-0"
                    >
                        <PaperAirplaneIcon className="h-6 w-6" />
                    </button>
                </form>
            </div>
        </div>
    );
};

const EmailDraftCard: React.FC<{ draft: EmailDraft }> = ({ draft }) => {
    const { addToast } = useAppContext();
    
    const handleCopyToClipboard = () => {
        navigator.clipboard.writeText(draft.body);
        addToast('Email body copied!', 'success');
    };

    return (
        <div className="border border-gray-600 rounded-lg mt-2">
            <div className="bg-gray-800/50 p-3 border-b border-gray-600">
                <h4 className="font-bold text-gray-100 flex items-center">
                    <EnvelopeIcon className="h-5 w-5 mr-2" />
                    Email Draft: {draft.recipientName}
                </h4>
            </div>
            <div className="p-3">
                <p className="text-gray-300 whitespace-pre-wrap text-sm">{draft.body}</p>
            </div>
            <div className="p-2 border-t border-gray-600 text-right">
                 <button 
                    onClick={handleCopyToClipboard}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300"
                 >
                    Copy to Clipboard
                 </button>
            </div>
        </div>
    );
};

export default AiAssistantView;