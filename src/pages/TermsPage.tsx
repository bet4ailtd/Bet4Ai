import { useLanguage, languages } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function TermsPage() {
  const { language, setLanguage } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);

  const content = {
    en: {
      title: 'Terms of Service',
      lastUpdated: 'Last Updated: January 2025',
      sections: [
        {
          title: '1. Acceptance of Terms',
          content: 'By accessing or using BET4AI ("the Service"), you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access the Service. These terms apply to all visitors, users, and others who access or use the Service.',
        },
        {
          title: '2. Reference and Entertainment Purpose Only',
          content: 'BET4AI provides football analytics and statistical insights for reference and entertainment purposes ONLY. The Service does NOT provide gambling advice, betting tips, betting recommendations, or any form of encouragement to gamble or place wagers. All content, data, analysis, predictions, and insights provided through the Service are purely analytical and informational in nature.',
        },
        {
          title: '3. No Gambling Advice',
          content: 'We explicitly state that BET4AI does NOT provide gambling advice. Our analytics and insights are designed for football enthusiasts, analysts, and researchers interested in statistical analysis of the sport. We do not recommend, encourage, or endorse any form of gambling activity. Any interpretation of our data as betting advice is strictly your own and not intended by us.',
        },
        {
          title: '4. User Responsibility',
          content: 'You acknowledge and agree that: (a) You are solely responsible for any decisions you make based on information obtained through the Service; (b) You will not interpret our analytics as betting advice or instructions; (c) You are responsible for understanding and complying with all applicable laws in your jurisdiction regarding gambling and betting activities; (d) BET4AI is not responsible for any financial losses you may incur from gambling activities.',
        },
        {
          title: '5. No Guarantees',
          content: 'BET4AI makes NO guarantees, warranties, or promises regarding the accuracy of predictions, the outcome of any sporting events, or any financial gains. Past statistical performance and analysis do not guarantee future results. Football matches are inherently unpredictable, and our analytical models reflect probabilities, not certainties.',
        },
        {
          title: '6. Intellectual Property',
          content: 'The Service and its original content, features, and functionality are owned by BET4AI and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our express written permission.',
        },
        {
          title: '7. Prohibited Uses',
          content: 'You agree not to use the Service: (a) For any unlawful purpose; (b) To solicit others to perform unlawful acts; (c) To violate any laws in your jurisdiction; (d) To infringe upon or violate our intellectual property rights; (e) To harass, abuse, or harm another person; (f) To upload malicious code or attempt to gain unauthorized access to our systems; (g) To resell or redistribute our content without permission.',
        },
        {
          title: '8. Limitation of Liability',
          content: 'In no event shall BET4AI, its directors, employees, partners, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the Service. Our total liability shall not exceed the amount you paid for the Service in the past 12 months.',
        },
        {
          title: '9. Age Restriction',
          content: 'The Service is intended for users who are at least 18 years of age. By using the Service, you confirm that you are at least 18 years old. If you are under 18, you may not use the Service.',
        },
        {
          title: '10. Changes to Terms',
          content: 'We reserve the right to modify or replace these Terms at any time at our sole discretion. We will provide notice of any changes by posting the new Terms on this page. Your continued use of the Service after any changes constitutes acceptance of the new Terms.',
        },
        {
          title: '11. Contact',
          content: 'For questions about these Terms of Service, please contact us via Telegram: @Bet4Ai_Support',
        },
      ],
    },
    vi: {
      title: 'Điều khoản Dịch vụ',
      lastUpdated: 'Cập nhật lần cuối: Tháng 1 năm 2025',
      sections: [
        {
          title: '1. Chấp nhận Điều khoản',
          content: 'Bằng việc truy cập hoặc sử dụng BET4AI ("Dịch vụ"), bạn đồng ý tuân thủ các Điều khoản Dịch vụ này. Nếu bạn không đồng ý với bất kỳ phần nào của các điều khoản này, bạn không được phép truy cập Dịch vụ. Các điều khoản này áp dụng cho tất cả khách truy cập, người dùng và những người khác truy cập hoặc sử dụng Dịch vụ.',
        },
        {
          title: '2. Chỉ Mang Tính Tham khảo và Giải trí',
          content: 'BET4AI cung cấp phân tích bóng đá và thông tin thống kê CHỈ cho mục đích tham khảo và giải trí. Dịch vụ KHÔNG cung cấp lời khuyên cờ bạc, mẹo cá cược, khuyến nghị cá cược, hoặc bất kỳ hình thức khuyến khích cờ bạc hoặc đặt cược nào. Tất cả nội dung, dữ liệu, phân tích, dự đoán và thông tin được cung cấp thông qua Dịch vụ hoàn toàn mang tính phân tích và thông tin.',
        },
        {
          title: '3. Không Có Lời Khuyên Cờ bạc',
          content: 'Chúng tôi tuyên bố rõ ràng rằng BET4AI KHÔNG cung cấp lời khuyên cờ bạc. Phân tích và thông tin của chúng tôi được thiết kế cho những người đam mê bóng đá, nhà phân tích và nhà nghiên cứu quan tâm đến phân tích thống kê của môn thể thao. Chúng tôi không khuyến nghị, khuyến khích hoặc tán thành bất kỳ hình thức hoạt động cờ bạc nào.',
        },
        {
          title: '4. Trách nhiệm của Người dùng',
          content: 'Bạn thừa nhận và đồng ý rằng: (a) Bạn hoàn toàn chịu trách nhiệm về mọi quyết định bạn đưa ra dựa trên thông tin có được thông qua Dịch vụ; (b) Bạn sẽ không hiểu phân tích của chúng tôi như lời khuyên hoặc hướng dẫn cá cược; (c) Bạn chịu trách nhiệm hiểu và tuân thủ tất cả các luật hiện hành trong khu vực pháp lý của bạn; (d) BET4AI không chịu trách nhiệm về bất kỳ tổn thất tài chính nào bạn có thể gánh chịu.',
        },
        {
          title: '5. Không Có Bảo đảm',
          content: 'BET4AI KHÔNG đưa ra bảo đảm, bảo hành hoặc lời hứa nào về độ chính xác của dự đoán, kết quả của bất kỳ sự kiện thể thao nào, hoặc bất kỳ lợi nhuận tài chính nào. Hiệu suất và phân tích thống kê trong quá khứ không đảm bảo kết quả trong tương lai.',
        },
        {
          title: '6. Quyền Sở hữu Trí tuệ',
          content: 'Dịch vụ và nội dung gốc, tính năng và chức năng của nó thuộc sở hữu của BET4AI và được bảo vệ bởi luật sở hữu trí tuệ quốc tế. Bạn không được sao chép, phân phối, sửa đổi hoặc tạo các tác phẩm phái sinh mà không có sự cho phép bằng văn bản rõ ràng của chúng tôi.',
        },
        {
          title: '7. Sử dụng Bị cấm',
          content: 'Bạn đồng ý không sử dụng Dịch vụ: (a) Cho bất kỳ mục đích bất hợp pháp nào; (b) Để lôi kéo người khác thực hiện các hành vi bất hợp pháp; (c) Để vi phạm bất kỳ luật nào trong khu vực pháp lý của bạn; (d) Để xâm phạm quyền sở hữu trí tuệ của chúng tôi; (e) Để quấy rối, lạm dụng hoặc gây hại cho người khác.',
        },
        {
          title: '8. Giới hạn Trách nhiệm',
          content: 'Trong mọi trường hợp, BET4AI, giám đốc, nhân viên, đối tác hoặc chi nhánh của nó sẽ không chịu trách nhiệm về bất kỳ thiệt hại gián tiếp, ngẫu nhiên, đặc biệt, hậu quả hoặc trừng phạt nào, bao gồm nhưng không giới hạn, mất lợi nhuận, dữ liệu, việc sử dụng, thiện chí hoặc các tổn thất vô hình khác.',
        },
        {
          title: '9. Hạn chế Độ tuổi',
          content: 'Dịch vụ dành cho người dùng từ 18 tuổi trở lên. Bằng việc sử dụng Dịch vụ, bạn xác nhận rằng bạn ít nhất 18 tuổi. Nếu bạn dưới 18 tuổi, bạn không được sử dụng Dịch vụ.',
        },
        {
          title: '10. Thay đổi Điều khoản',
          content: 'Chúng tôi bảo lưu quyền sửa đổi hoặc thay thế các Điều khoản này bất cứ lúc nào theo quyết định riêng của chúng tôi. Chúng tôi sẽ thông báo về bất kỳ thay đổi nào bằng cách đăng Điều khoản mới trên trang này.',
        },
        {
          title: '11. Liên hệ',
          content: 'Để biết câu hỏi về các Điều khoản Dịch vụ này, vui lòng liên hệ với chúng tôi qua Telegram: @Bet4Ai_Support',
        },
      ],
    },
    zh: {
      title: '服务条款',
      lastUpdated: '最后更新：2025年1月',
      sections: [
        {
          title: '1. 条款接受',
          content: '通过访问或使用BET4AI（"服务"），您同意受这些服务条款的约束。如果您不同意这些条款的任何部分，您不得访问服务。这些条款适用于所有访问或使用服务的访客、用户和其他人。',
        },
        {
          title: '2. 仅供参考和娱乐目的',
          content: 'BET4AI仅为参考和娱乐目的提供足球分析和统计见解。服务不提供赌博建议、投注提示、投注建议或任何形式的赌博或下注鼓励。通过服务提供的所有内容、数据、分析、预测和见解纯粹是分析性和信息性的。',
        },
        {
          title: '3. 无赌博建议',
          content: '我们明确声明BET4AI不提供赌博建议。我们的分析和见解是为对体育统计分析感兴趣的足球爱好者、分析师和研究人员设计的。我们不推荐、鼓励或支持任何形式的赌博活动。将我们的数据解释为投注建议完全是您自己的行为，并非我们的本意。',
        },
        {
          title: '4. 用户责任',
          content: '您承认并同意：(a) 您对根据通过服务获得的信息做出的任何决定承担全部责任；(b) 您不会将我们的分析解释为投注建议或指示；(c) 您有责任了解并遵守您所在司法管辖区有关赌博和投注活动的所有适用法律；(d) BET4AI不对您可能因赌博活动而遭受的任何财务损失负责。',
        },
        {
          title: '5. 无保证',
          content: 'BET4AI不对预测的准确性、任何体育赛事的结果或任何财务收益做出任何保证、担保或承诺。过去的统计表现和分析不保证未来的结果。足球比赛本质上是不可预测的，我们的分析模型反映的是概率，而不是确定性。',
        },
        {
          title: '6. 知识产权',
          content: '服务及其原创内容、功能和功能由BET4AI拥有，并受国际版权、商标、专利、商业秘密和其他知识产权法律保护。未经我们明确书面许可，您不得复制、分发、修改或创建衍生作品。',
        },
        {
          title: '7. 禁止使用',
          content: '您同意不将服务用于：(a) 任何非法目的；(b) 诱使他人实施非法行为；(c) 违反您所在司法管辖区的任何法律；(d) 侵犯我们的知识产权；(e) 骚扰、虐待或伤害他人；(f) 上传恶意代码或试图未经授权访问我们的系统；(g) 未经许可转售或重新分发我们的内容。',
        },
        {
          title: '8. 责任限制',
          content: '在任何情况下，BET4AI、其董事、员工、合作伙伴或关联公司均不对任何间接、附带、特殊、后果性或惩罚性损害承担责任，包括但不限于利润损失、数据损失、使用损失、商誉损失或其他无形损失。',
        },
        {
          title: '9. 年龄限制',
          content: '服务面向至少18岁的用户。使用服务即表示您确认您至少18岁。如果您未满18岁，则不得使用服务。',
        },
        {
          title: '10. 条款变更',
          content: '我们保留随时自行决定修改或替换这些条款的权利。我们将通过在此页面上发布新条款来通知任何更改。在任何更改后继续使用服务即构成接受新条款。',
        },
        {
          title: '11. 联系方式',
          content: '如对这些服务条款有任何疑问，请通过Telegram联系我们：@Bet4Ai_Support',
        },
      ],
    },
    ja: {
      title: '利用規約',
      lastUpdated: '最終更新：2025年1月',
      sections: [
        {
          title: '1. 規約の承諾',
          content: 'BET4AI（「本サービス」）にアクセスまたは使用することにより、お客様はこの利用規約に拘束されることに同意したものとみなされます。これらの規約の一部に同意しない場合は、本サービスにアクセスすることはできません。',
        },
        {
          title: '2. 参考およびエンターテイメント目的のみ',
          content: 'BET4AIは、参考およびエンターテイメント目的のみでサッカー分析と統計的インサイトを提供します。本サービスは、ギャンブルアドバイス、ベッティングヒント、ベッティング推奨、またはギャンブルや賭けを奨励するいかなる形式も提供しません。',
        },
        {
          title: '3. ギャンブルアドバイスなし',
          content: 'BET4AIはギャンブルアドバイスを提供しないことを明示します。当社の分析とインサイトは、スポーツの統計分析に興味のあるサッカー愛好家、アナリスト、研究者向けに設計されています。いかなる形式のギャンブル活動も推奨、奨励、支持しません。',
        },
        {
          title: '4. ユーザーの責任',
          content: 'お客様は以下に同意します：(a) 本サービスを通じて得た情報に基づいて行う決定については、お客様が全責任を負います。(b) 当社の分析をベッティングアドバイスまたは指示として解釈しません。(c) お客様の管轄区域におけるギャンブルおよびベッティング活動に関するすべての適用法を理解し遵守する責任があります。(d) BET4AIは、ギャンブル活動から生じる財務的損失について責任を負いません。',
        },
        {
          title: '5. 保証なし',
          content: 'BET4AIは、予測の正確性、スポーツイベントの結果、または財務的利益について、いかなる保証、担保、または約束も行いません。過去の統計的パフォーマンスと分析は将来の結果を保証するものではありません。',
        },
        {
          title: '6. 知的財産権',
          content: '本サービスおよびそのオリジナルコンテンツ、機能、機能性はBET4AIが所有し、国際著作権、商標、特許、営業秘密およびその他の知的財産法により保護されています。',
        },
        {
          title: '7. 禁止事項',
          content: 'お客様は本サービスを以下の目的で使用しないことに同意します：(a) 違法な目的；(b) 他者に違法行為を行うよう勧誘すること；(c) お客様の管轄区域の法律に違反すること；(d) 当社の知的財産権を侵害すること；(e) 他者を嫌がらせ、虐待、または危害を加えること。',
        },
        {
          title: '8. 責任の制限',
          content: 'いかなる場合も、BET4AI、その取締役、従業員、パートナー、または関連会社は、本サービスの使用から生じる間接的、偶発的、特別、結果的、または懲罰的損害について責任を負いません。',
        },
        {
          title: '9. 年齢制限',
          content: '本サービスは18歳以上のユーザーを対象としています。本サービスを使用することにより、お客様は少なくとも18歳であることを確認します。18歳未満の場合は、本サービスを使用できません。',
        },
        {
          title: '10. 規約の変更',
          content: '当社は、独自の裁量でいつでもこれらの規約を変更または置き換える権利を留保します。変更がある場合は、このページに新しい規約を掲載することで通知します。',
        },
        {
          title: '11. お問い合わせ',
          content: 'この利用規約に関するご質問は、Telegramでお問い合わせください：@Bet4Ai_Support',
        },
      ],
    },
    ko: {
      title: '서비스 약관',
      lastUpdated: '최종 업데이트: 2025년 1월',
      sections: [
        {
          title: '1. 약관 동의',
          content: 'BET4AI("서비스")에 접근하거나 사용함으로써 귀하는 이 서비스 약관에 구속됨에 동의합니다. 이 약관의 일부에 동의하지 않는 경우 서비스에 접근할 수 없습니다.',
        },
        {
          title: '2. 참고 및 엔터테인먼트 목적만',
          content: 'BET4AI는 참고 및 엔터테인먼트 목적으로만 축구 분석 및 통계적 인사이트를 제공합니다. 서비스는 도박 조언, 베팅 팁, 베팅 추천 또는 도박이나 베팅을 권장하는 어떤 형태도 제공하지 않습니다.',
        },
        {
          title: '3. 도박 조언 없음',
          content: 'BET4AI는 도박 조언을 제공하지 않음을 명시합니다. 우리의 분석과 인사이트는 스포츠의 통계 분석에 관심이 있는 축구 팬, 분석가, 연구원을 위해 설계되었습니다. 어떤 형태의 도박 활동도 추천, 권장 또는 지지하지 않습니다.',
        },
        {
          title: '4. 사용자 책임',
          content: '귀하는 다음에 동의합니다: (a) 서비스를 통해 얻은 정보를 기반으로 하는 모든 결정에 대해 전적으로 책임집니다. (b) 우리의 분석을 베팅 조언이나 지시로 해석하지 않습니다. (c) 귀하의 관할권에서 도박 및 베팅 활동에 관한 모든 적용 법률을 이해하고 준수할 책임이 있습니다. (d) BET4AI는 도박 활동으로 인해 발생할 수 있는 재정적 손실에 대해 책임지지 않습니다.',
        },
        {
          title: '5. 보증 없음',
          content: 'BET4AI는 예측의 정확성, 스포츠 이벤트의 결과 또는 재정적 이익에 대해 어떠한 보증, 담보 또는 약속도 하지 않습니다. 과거의 통계적 성과와 분석은 미래의 결과를 보장하지 않습니다.',
        },
        {
          title: '6. 지적 재산권',
          content: '서비스와 그 원본 콘텐츠, 기능 및 기능성은 BET4AI가 소유하며 국제 저작권, 상표, 특허, 영업 비밀 및 기타 지적 재산권법에 의해 보호됩니다.',
        },
        {
          title: '7. 금지 사용',
          content: '귀하는 서비스를 다음 목적으로 사용하지 않기로 동의합니다: (a) 불법적인 목적; (b) 타인에게 불법 행위를 수행하도록 권유; (c) 귀하의 관할권 법률 위반; (d) 우리의 지적 재산권 침해; (e) 타인을 괴롭히거나 학대하거나 해치는 행위.',
        },
        {
          title: '8. 책임 제한',
          content: '어떠한 경우에도 BET4AI, 그 이사, 직원, 파트너 또는 계열사는 서비스 사용으로 인한 간접적, 우발적, 특별, 결과적 또는 징벌적 손해에 대해 책임지지 않습니다.',
        },
        {
          title: '9. 연령 제한',
          content: '서비스는 18세 이상의 사용자를 대상으로 합니다. 서비스를 사용함으로써 귀하는 최소 18세임을 확인합니다. 18세 미만인 경우 서비스를 사용할 수 없습니다.',
        },
        {
          title: '10. 약관 변경',
          content: '당사는 언제든지 단독 재량으로 이 약관을 수정하거나 교체할 권리를 보유합니다. 변경 사항이 있는 경우 이 페이지에 새 약관을 게시하여 알려드립니다.',
        },
        {
          title: '11. 연락처',
          content: '이 서비스 약관에 관한 질문이 있으시면 Telegram으로 문의하세요: @Bet4Ai_Support',
        },
      ],
    },
  };

  const currentContent = content[language as keyof typeof content] || content.en;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {languages.find(l => l.code === language)?.label}
                <ChevronDown className="w-4 h-4" />
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-2 py-2 w-32 glass-card rounded-lg shadow-lg">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                        language === lang.code
                          ? 'text-primary'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="text-4xl font-bold font-display mb-4">{currentContent.title}</h1>
            <p className="text-muted-foreground">{currentContent.lastUpdated}</p>
          </div>

          <div className="space-y-8">
            {currentContent.sections.map((section, index) => (
              <div key={index} className="glass-card rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-4">{section.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2025 BET4AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
