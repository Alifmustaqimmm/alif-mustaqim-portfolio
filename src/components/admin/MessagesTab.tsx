'use client';

import { useRouter } from 'next/navigation';
import { CheckCheck, MailOpen } from 'lucide-react';
import { toast } from 'sonner';
import { deleteMessageAction, markMessageReadAction } from '@/app/admin/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import type { ContactMessage } from '@/types/portfolio';

export function MessagesTab({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Inbox</CardTitle>
        <CardDescription>
          Messages submitted through the public Contact section.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center text-sm text-[#A1A1AA]">
            <MailOpen className="mb-3 h-8 w-8 text-[#8B5CF6]/70" />
            No contact messages received yet.
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className="rounded-2xl border border-white/10 bg-[#09090B]/70 p-5"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-base font-semibold text-[#FAFAFA]">
                      {msg.subject}
                    </h4>
                    <Badge variant={msg.is_read ? 'secondary' : 'default'}>
                      {msg.is_read ? 'Read' : 'New'}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-[#C4B5FD]">
                    From: {msg.sender_name} ({msg.sender_email}) •{' '}
                    {new Date(msg.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={async () => {
                      const res = await markMessageReadAction(msg.id, !msg.is_read);
                      if (res.error) toast.error(res.error);
                      else {
                        toast.success(
                          msg.is_read ? 'Marked as unread.' : 'Marked as read.'
                        );
                        router.refresh();
                      }
                    }}
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    {msg.is_read ? 'Mark Unread' : 'Mark Read'}
                  </Button>
                  <ConfirmDeleteButton
                    itemName={`message from ${msg.sender_name}`}
                    onConfirm={async () => {
                      const res = await deleteMessageAction(msg.id);
                      if (res.error) toast.error(res.error);
                      else {
                        toast.success('Message deleted.');
                        router.refresh();
                      }
                    }}
                  />
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line rounded-xl border border-white/5 bg-[#18181B]/60 p-4 text-sm text-[#A1A1AA]">
                {msg.message}
              </p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
