const Chat = require("../models/Chat");
const Policy = require("../models/Policy");
const UnansweredQuestion = require("../models/UnansweredQuestion");

// ======================================================
// SEND CHAT
// ======================================================

const sendChat = async (req, res) => {
  try {
    const { userId, message } = req.body;

    // ======================================================
    // VALIDATION
    // ======================================================

    if (!userId || !message) {
      return res.status(400).json({
        success: false,
        message: "User ID and message are required",
      });
    }

    const userMessage = message.trim();

    if (!userMessage) {
      return res.status(400).json({
        success: false,
        message: "Message cannot be empty",
      });
    }

    console.log("=================================");
    console.log("User question:", userMessage);

    // ======================================================
    // NORMALIZE QUESTION
    // ======================================================

    const question = userMessage
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    let responseText = "";
    let policyFound = false;

    // ======================================================
    // 1. GREETING
    // ======================================================

    if (
      containsAny(question, [
        "hi",
        "hello",
        "hey",
        "good morning",
        "good afternoon",
        "good evening",
      ])
    ) {
      responseText = `🤖 **Quick Answer**

• Hello! 👋  
• I am your Virtual Banking Assistant.  
• I can help you with banking policies, KYC, loans, EMI, credit cards, bank accounts, interest rates and more.

💡 Try asking: "What is EMI?" or "What is KYC?"`;

    // ======================================================
    // 2. THANK YOU
    // ======================================================

    } else if (
      containsAny(question, [
        "thank you",
        "thanks",
        "thank",
      ])
    ) {
      responseText = `🤖 **You're welcome!** 😊

• I'm happy to help.
• Feel free to ask another banking question.`;

    // ======================================================
    // 3. EMI
    // ======================================================

    } else if (
      containsAny(question, [
        "emi",
        "equated monthly installment",
        "equated monthly instalment",
      ])
    ) {
      responseText = `🤖 **Quick Answer**

• **EMI** stands for **Equated Monthly Instalment**.
• It is the fixed amount a borrower generally pays every month toward a loan.
• EMI consists of both **principal and interest**.
• The EMI depends mainly on the **loan amount, interest rate and loan tenure**.

💡 You can also use the **EMI Calculator** from the sidebar to calculate your monthly EMI.`;

    // ======================================================
    // 4. KYC
    // ======================================================

    } else if (
      containsAny(question, [
        "kyc",
        "know your customer",
      ])
    ) {

      if (
        containsAny(question, [
          "why",
          "purpose",
          "reason",
          "important",
        ])
      ) {
        responseText = `🤖 **Quick Answer**

• **KYC (Know Your Customer)** is required to verify the identity of banking customers.
• It helps banks prevent **identity fraud and misuse of banking services**.
• KYC also supports compliance with applicable banking and financial regulations.
• Customers may be asked to provide valid identity and address documents.`;

      } else if (
        containsAny(question, [
          "document",
          "documents",
          "proof",
          "required",
          "need",
        ])
      ) {
        responseText = `🤖 **KYC Documents**

• Aadhaar Card may be accepted as an identity/address document, subject to applicable requirements.
• PAN Card may be required for banking and financial transactions.
• Passport and other officially valid documents may also be accepted.
• The exact documents depend on the banking service and applicable requirements.`;

      } else {
        responseText = `🤖 **Quick Answer**

• **KYC** stands for **Know Your Customer**.
• It is the process used by banks to verify a customer's identity.
• KYC helps banks maintain accurate customer information and reduce financial misuse.
• Customers may need to submit valid identity and address documents.`;
      }

    // ======================================================
    // 5. HOME LOAN
    // ======================================================

    } else if (
      containsAny(question, [
        "home loan",
        "housing loan",
        "house loan",
      ])
    ) {

      if (
        containsAny(question, [
          "document",
          "documents",
          "proof",
          "required",
          "need",
        ])
      ) {
        responseText = `🤖 **Home Loan Documents**

Common documents that may be required include:

• Identity proof such as Aadhaar Card or Passport.
• PAN Card.
• Address proof.
• Income proof such as salary slips or income documents.
• Bank statements.
• Property-related documents.
• Additional documents may be required depending on the lender and applicant.`;

      } else if (
        containsAny(question, [
          "eligibility",
          "eligible",
          "qualify",
        ])
      ) {
        responseText = `🤖 **Home Loan Eligibility**

Eligibility generally depends on:

• Applicant's income.
• Age.
• Employment or income stability.
• Credit history/credit score.
• Existing financial obligations.
• Property and loan-related requirements.

The exact eligibility criteria depend on the applicable bank policy.`;

      } else {
        responseText = `🤖 **Home Loan**

• A home loan is a loan used to purchase, construct or improve a residential property.
• The borrower generally repays the loan through monthly EMIs.
• Interest rate, eligibility, tenure and documentation depend on the applicable lending policy.`;
      }

    // ======================================================
    // 6. EDUCATION LOAN
    // ======================================================

    } else if (
      containsAny(question, [
        "education loan",
        "student loan",
        "study loan",
      ])
    ) {

      if (
        containsAny(question, [
          "document",
          "documents",
          "proof",
          "required",
        ])
      ) {
        responseText = `🤖 **Education Loan Documents**

Commonly required documents may include:

• Student identity proof.
• Address proof.
• Academic records/mark sheets.
• Admission or offer letter from the educational institution.
• Course fee details.
• Parent/guardian income documents where applicable.
• Bank statements or other supporting documents.

Exact requirements depend on the lender's policy.`;

      } else {
        responseText = `🤖 **Education Loan**

• An education loan helps students finance eligible higher-education expenses.
• It may cover expenses such as tuition fees and other approved educational costs.
• Eligibility, interest rate, repayment and documentation depend on the applicable policy.`;
      }

    // ======================================================
    // 7. PERSONAL LOAN
    // ======================================================

    } else if (
      containsAny(question, [
        "personal loan",
        "personal loans",
      ])
    ) {

      responseText = `🤖 **Personal Loan**

• A personal loan is generally an unsecured loan provided for eligible personal expenses.
• It usually does not require the borrower to pledge a specific asset as security, subject to lender policy.
• Approval may depend on income, credit history, repayment capacity and other eligibility criteria.
• Interest rate and loan tenure depend on the applicable policy.`;

    // ======================================================
    // 8. LOAN COMPARISON
    // ======================================================

    } else if (
      containsAny(question, [
        "compare loan",
        "compare loans",
        "loan comparison",
        "difference between loans",
        "different loans",
      ])
    ) {

      responseText = `🤖 **Loan Comparison**

| Feature | Home Loan | Education Loan | Personal Loan |
|---|---|---|---|
| Purpose | Purchase/construction of home | Higher education | Personal expenses |
| Typical security | May involve property | Depends on loan/policy | Usually unsecured |
| Borrower | Home buyer | Student/parent/guardian | Individual |
| Repayment | Monthly repayment/EMI | Depends on lender terms | Monthly EMI |
| Eligibility | Income, credit, property etc. | Student/course/co-borrower etc. | Income and credit profile |
| Documents | Identity, income, property documents | Identity, academic/admission and income documents | Identity, income and financial documents |

💡 Exact terms depend on the applicable bank policy.`;

    // ======================================================
    // 9. LOAN GENERAL
    // ======================================================

    } else if (
      containsAny(question, [
        "loan",
        "lending",
        "borrow",
        "borrower",
      ])
    ) {

      if (
        containsAny(question, [
          "interest",
          "rate",
          "interest rate",
        ])
      ) {
        responseText = `🤖 **Loan Interest Rate**

• The interest rate is the cost charged by a lender for providing a loan.
• It affects the borrower's EMI and total repayment amount.
• The applicable rate depends on the type of loan, lender policy and borrower eligibility.`;

      } else if (
        containsAny(question, [
          "eligibility",
          "eligible",
          "qualify",
        ])
      ) {
        responseText = `🤖 **Loan Eligibility**

Loan eligibility may depend on:

• Income.
• Age.
• Employment/income stability.
• Credit history.
• Existing liabilities.
• Repayment capacity.
• Type and purpose of the loan.`;

      } else if (
        containsAny(question, [
          "document",
          "documents",
          "proof",
        ])
      ) {
        responseText = `🤖 **Loan Documents**

Common loan documents may include:

• Identity proof.
• Address proof.
• PAN Card.
• Income proof.
• Bank statements.
• Employment/business-related documents.
• Additional documents depending on the loan type.`;

      } else {
        responseText = `🤖 **Loans**

• A loan is an amount borrowed from a bank or financial institution.
• The borrower repays the principal along with applicable interest.
• Important loan factors include interest rate, tenure, EMI, eligibility and documentation.`;
      }

    // ======================================================
    // 10. CREDIT CARD
    // ======================================================

    } else if (
      containsAny(question, [
        "credit card",
        "credit cards",
      ])
    ) {

      if (
        containsAny(question, [
          "eligibility",
          "eligible",
          "qualify",
        ])
      ) {
        responseText = `🤖 **Credit Card Eligibility**

• Eligibility may depend on income.
• Credit history and credit score can be considered.
• Age and employment/income stability may also be relevant.
• The exact criteria depend on the bank's policy.`;

      } else if (
        containsAny(question, [
          "limit",
          "credit limit",
        ])
      ) {
        responseText = `🤖 **Credit Card Limit**

• A credit limit is the maximum amount that can generally be used on a credit card.
• The limit may depend on income, credit history and the bank's assessment.
• Banks may review the limit periodically according to their policies.`;

      } else {
        responseText = `🤖 **Credit Card**

• A credit card allows customers to make purchases using a predefined credit limit.
• The amount used generally needs to be repaid according to the card's terms.
• Interest and other charges may apply depending on the transaction and repayment conditions.`;
      }

    // ======================================================
    // 11. BANK ACCOUNT
    // ======================================================

    } else if (
      containsAny(question, [
        "bank account",
        "account opening",
        "open account",
        "opening account",
        "savings account",
        "current account",
      ])
    ) {

      responseText = `🤖 **Bank Account**

• Opening a bank account generally involves customer identification and verification.
• KYC documents may be required.
• The exact requirements depend on the type of account.
• Banks may also require contact and financial information where applicable.`;

    // ======================================================
    // 12. INTEREST RATE
    // ======================================================

    } else if (
      containsAny(question, [
        "interest rate",
        "interest",
      ])
    ) {

      responseText = `🤖 **Interest Rate**

• An interest rate represents the percentage charged on a loan or paid on certain deposits.
• For loans, a higher interest rate generally increases the repayment cost.
• The applicable rate depends on the product, lender and applicable terms.`;

    // ======================================================
    // 13. DIGITAL BANKING
    // ======================================================

    } else if (
      containsAny(question, [
        "digital banking",
        "online banking",
        "internet banking",
        "mobile banking",
      ])
    ) {

      responseText = `🤖 **Digital Banking**

• Digital banking allows customers to access banking services through online or mobile platforms.
• Common services include checking balances, transferring money and managing accounts.
• Customers should protect passwords, PINs and authentication information.`;

    // ======================================================
    // 14. IF / ELSE POLICY SEARCH
    // ======================================================

    } else {

      const policies = await searchPolicies(question);

      if (policies.length > 0) {

        policyFound = true;

        const policy = policies[0];

        console.log("Selected policy:", policy.title);

        const policyInformation = `
          ${policy.description || ""}
          ${policy.content || ""}
        `;

        const answer = createPolicyAnswer(
          question,
          policyInformation,
          policy
        );

        responseText =
          `🤖 **Quick Answer**\n\n${answer}\n\n📄 **Source:** ${policy.title}`;

      } else {

        responseText = `🤖 **Quick Answer**

I couldn't find a specific answer for that question.

💡 You can ask me about:

• KYC
• EMI
• Home Loans
• Education Loans
• Personal Loans
• Loan Eligibility
• Loan Documents
• Loan Comparison
• Credit Cards
• Bank Accounts
• Interest Rates
• Digital Banking
• Banking Policies

Try asking a specific question such as:
**"What documents are required for a home loan?"**`;
      }
    }

    // ======================================================
    // SAVE CHAT
    // ======================================================

    const chat = await Chat.create({
      userId,
      message: userMessage,
      response: responseText,
    });

    console.log("Chat saved:", chat._id);

    // ======================================================
    // SAVE UNANSWERED QUESTION
    // ======================================================

    if (!policyFound && responseText.includes("couldn't find")) {

      try {

        await UnansweredQuestion.create({
          userId,
          chatId: chat._id,
          question: userMessage,
          status: "Pending",
        });

      } catch (error) {

        console.error(
          "UNANSWERED QUESTION SAVE ERROR:",
          error
        );
      }
    }

    // ======================================================
    // RESPONSE
    // ======================================================

    res.status(201).json({
      success: true,
      response: responseText,
      chat,
      policyFound,
      unanswered: !policyFound,
    });

  } catch (error) {

    console.error("SEND CHAT ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// SEARCH POLICIES
// ======================================================

async function searchPolicies(question) {

  const stopWords = [
    "tell",
    "me",
    "about",
    "what",
    "what's",
    "is",
    "are",
    "the",
    "this",
    "that",
    "policy",
    "please",
    "explain",
    "give",
    "information",
    "can",
    "you",
    "how",
    "why",
    "does",
    "do",
    "for",
    "with",
    "from",
    "and",
    "or",
    "of",
    "to",
    "a",
    "an",
    "in",
    "on",
    "at",
    "by",
    "it",
    "be",
    "required",
    "need",
    "needed",
    "which",
    "when",
    "where",
  ];

  const words = question
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2)
    .filter((word) => !stopWords.includes(word));

  if (words.length === 0) {
    return [];
  }

  const conditions = [];

  words.forEach((word) => {

    conditions.push(
      {
        title: {
          $regex: word,
          $options: "i",
        },
      },
      {
        category: {
          $regex: word,
          $options: "i",
        },
      },
      {
        keywords: {
          $regex: word,
          $options: "i",
        },
      },
      {
        description: {
          $regex: word,
          $options: "i",
        },
      },
      {
        content: {
          $regex: word,
          $options: "i",
        },
      }
    );

  });

  const policies = await Policy.find({
    status: "Active",
    $or: conditions,
  }).limit(10);

  return policies;
}


// ======================================================
// CREATE POLICY ANSWER
// ======================================================

function createPolicyAnswer(
  question,
  policyText,
  policy
) {

  let cleanText = policyText

    .replace(/Policy Title:/gi, "")
    .replace(/Category:/gi, "")
    .replace(/Description:/gi, "")
    .replace(/Policy Content:/gi, "")
    .replace(/Important notice:[\s\S]*/gi, "")
    .replace(/Important Note:[\s\S]*/gi, "")
    .replace(/Disclaimer:[\s\S]*/gi, "")
    .replace(/--------------------/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleanText) {

    return "• The uploaded policy contains information related to your question.";
  }

  const questionWords = question
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2);

  const sentences = cleanText
    .split(/[.!?]+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length >= 15);

  // ======================================================
  // SCORE SENTENCES
  // ======================================================

  const scoredSentences = sentences.map((sentence) => {

    const lowerSentence = sentence.toLowerCase();

    let score = 0;

    questionWords.forEach((word) => {

      if (lowerSentence.includes(word)) {
        score++;
      }

    });

    return {
      sentence,
      score,
    };

  });

  scoredSentences.sort(
    (a, b) => b.score - a.score
  );

  const relevantSentences = scoredSentences
    .filter((item) => item.score > 0)
    .slice(0, 3)
    .map((item) => item.sentence);

  if (relevantSentences.length > 0) {

    return relevantSentences
      .map((sentence) => {

        if (sentence.length > 220) {
          sentence =
            sentence.substring(0, 220) + "...";
        }

        return `• ${sentence}`;
      })
      .join("\n");
  }

  // fallback

  return sentences
    .slice(0, 2)
    .map((sentence) => {

      if (sentence.length > 220) {
        sentence =
          sentence.substring(0, 220) + "...";
      }

      return `• ${sentence}`;

    })
    .join("\n");
}


// ======================================================
// HELPER
// ======================================================

function containsAny(text, words) {

  return words.some((word) => {

    return text.includes(word);

  });

}


// ======================================================
// GET CHAT HISTORY
// ======================================================

const getChatHistory = async (req, res) => {

  try {

    const { userId } = req.params;

    const chats = await Chat.find({
      userId,
    }).sort({
      createdAt: 1,
    });

    res.json({
      success: true,
      chats,
    });

  } catch (error) {

    console.error(
      "GET CHAT HISTORY ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ALL CHATS - ADMIN
// ======================================================

const getAllChats = async (req, res) => {

  try {

    const chats = await Chat.find()
      .populate(
        "userId",
        "name email customerId bankAccountNumber"
      )
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      chats,
    });

  } catch (error) {

    console.error(
      "GET ALL CHATS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// EXPORT
// ======================================================

module.exports = {
  sendChat,
  getChatHistory,
  getAllChats,
};
