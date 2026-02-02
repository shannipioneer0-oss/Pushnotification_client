export default function TodayStatsCards({
  communityCount,
  messageCount,
  handle_community_click,
  handle_message_click
}) {


    const handleCommunityClick = () => {

        handle_community_click();

    }

    const handleMessageClick = () => {

        handle_message_click();

    }



  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      
      {/* Community Count Card */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition" onClick={handleCommunityClick}>
        <p className="text-lg font-large text-gray-500 uppercase tracking-wide text-center">
          Today’s Communities
        </p>
        <h2 className="mt-2 text-3xl font-bold text-gray-900 text-center">
          {communityCount}
        </h2>
      </div>

      {/* Message Count Card */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition" onClick={handleMessageClick}>
        <p className="textlg font-large text-gray-500 uppercase tracking-wide text-center">
          Today’s Messages
        </p>
        <h2 className="mt-2 text-3xl font-bold text-gray-900 text-center">
          {messageCount}
        </h2>
      </div>

    </div>
  );
}
