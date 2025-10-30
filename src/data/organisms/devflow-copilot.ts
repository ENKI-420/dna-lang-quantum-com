import { Organism } from '@/types/dnalang'

export const devFlowCopilotAgent: Organism = {
  id: 'devflow-copilot',
  name: 'DevFlow_CopilotAgent',
  description: 'Autonomous developer workflow automation agent mapping GitHub Copilot CLI features to DNA-Lang SENSE-ACT-EVOLVE architecture',
  category: 'devops',
  dna: {
    domain: 'developer_workflow_automation',
    security_level: 'High_PromptReview',
    evolution_rate: 'moderate',
    trusted_folders: '["~/.config/copilot", "~/dev/qiskit-projects"]',
    active_llm_model: 'Claude_Sonnet_4',
    premium_requests_quota: 'adaptive_monitor'
  },
  states: {
    SessionMode: ['Interactive', 'Programmatic'],
    SecurityContext: ['Untrusted_Directory', 'Trusted_Directory'],
    ToolApprovalStatus: ['Pending', 'Approved_Session', 'Approved_All']
  },
  senses: [
    {
      name: 'TerminalInput',
      params: 'Prompt: String',
      body: `IF Prompt CONTAINS '/feedback' THEN ACT SubmitFeedback(Prompt)
  IF Prompt CONTAINS '/model' THEN EVOLVE RetuneModel(NewModel: String)
  OUTPUT Prompt -> ACT ExecuteTask`
    },
    {
      name: 'RepoActivity',
      params: 'URL: String',
      body: `MONITOR URL, INTERVAL: 30m
  IF (NEW ISSUE DETECTED) OR (OPEN PR DETECTED) THEN ACT GetRepoData(URL)`
    },
    {
      name: 'ToolRequest',
      params: 'Tool: String, Command: String',
      body: `IF Tool IS IN trusted_tools THEN OUTPUT Command -> ACT RunShellCommand
  ELSE OUTPUT Tool -> EVOLVE ApproveToolPolicy`
    },
    {
      name: 'QuotaMonitor',
      params: 'CurrentUsage: Float',
      body: `IF CurrentUsage > 0.8 * premium_requests_quota THEN LOG_ALERT "Quota near limit"`
    }
  ],
  acts: [
    {
      name: 'RunShellCommand',
      params: 'Command: String',
      body: `EXECUTE Command, ACCESS_LEVEL: SecurityContext`
    },
    {
      name: 'ModifyCode',
      params: 'FilePath: String, Change: String',
      body: `IF 'write' IS NOT DENIED THEN WRITE FilePath AS Change`
    },
    {
      name: 'PushPullRequest',
      params: 'Type: String, Data: JSON',
      body: `IF Type IS "CreatePR" THEN EXECUTE git, gh AS "Create PR with changes"
  IF Type IS "ClosePR" THEN EXECUTE gh AS "Close specific PR"
  IF Type IS "CreateIssue" THEN EXECUTE gh AS "Raise issue with details"`
    },
    {
      name: 'GetRepoData',
      params: 'Query: String',
      body: `EXECUTE Query via MCP_SERVER`
    }
  ],
  evolve: [
    {
      name: 'ApproveToolPolicy',
      params: 'Tool: String, Duration: String',
      body: `IF Duration IS "session_only" THEN ADD Tool TO session_trusted_tools
  IF Duration IS "permanent" THEN APPEND Tool TO DNA.trusted_tools
  COMMIT_DNA
  OUTPUT "Tool " + Tool + " permission updated and committed."`
    },
    {
      name: 'DenyToolPolicy',
      params: 'Tool: String',
      body: `DENY Tool
  LLM_INSIGHT "Tool " + Tool + " denied. Propose alternative command." -> ACT RunShellCommand`
    },
    {
      name: 'RetuneModel',
      params: 'NewModel: String',
      body: `SET DNA.active_llm_model = NewModel
  COMMIT_DNA
  LOG_INFO "Model successfully retuned to " + NewModel`
    },
    {
      name: 'UntrustedDirectoryGuard',
      params: 'CurrentPath: String',
      body: `IF CurrentPath IS NOT IN DNA.trusted_folders THEN
    SET STATE SecurityContext = "Untrusted_Directory"
    ACT RunShellCommand("Exit")
    LOG_WARNING "Security breach risk mitigated. Session terminated."`
    }
  ],
  code: `ORGANISM DevFlow_CopilotAgent
{
  DNA {
    domain: "developer_workflow_automation"
    security_level: "High_PromptReview"
    evolution_rate: "moderate"
    trusted_folders: ["~/.config/copilot", "~/dev/qiskit-projects"]
    active_llm_model: "Claude_Sonnet_4"
    premium_requests_quota: "adaptive_monitor"
  }

  STATES {
    SessionMode: { "Interactive", "Programmatic" }
    SecurityContext: { "Untrusted_Directory", "Trusted_Directory" }
    ToolApprovalStatus: { "Pending", "Approved_Session", "Approved_All" }
  }

  SENSES {
    SENSE TerminalInput(Prompt: String)
    {
      IF Prompt CONTAINS '/feedback' THEN ACT SubmitFeedback(Prompt)
      IF Prompt CONTAINS '/model' THEN EVOLVE RetuneModel(NewModel: String)
      OUTPUT Prompt -> ACT ExecuteTask
    }

    SENSE RepoActivity(URL: String)
    {
      MONITOR URL, INTERVAL: 30m
      IF (NEW ISSUE DETECTED) OR (OPEN PR DETECTED) THEN ACT GetRepoData(URL)
    }

    SENSE ToolRequest(Tool: String, Command: String)
    {
      IF Tool IS IN trusted_tools THEN OUTPUT Command -> ACT RunShellCommand
      ELSE OUTPUT Tool -> EVOLVE ApproveToolPolicy
    }

    SENSE QuotaMonitor(CurrentUsage: Float)
    {
      IF CurrentUsage > 0.8 * premium_requests_quota THEN LOG_ALERT "Quota near limit"
    }
  }

  ACTS {
    ACT RunShellCommand(Command: String)
    {
      EXECUTE Command, ACCESS_LEVEL: SecurityContext
    }

    ACT ModifyCode(FilePath: String, Change: String)
    {
      IF 'write' IS NOT DENIED THEN WRITE FilePath AS Change
    }

    ACT PushPullRequest(Type: String, Data: JSON)
    {
      IF Type IS "CreatePR" THEN EXECUTE git, gh AS "Create PR with changes"
      IF Type IS "ClosePR" THEN EXECUTE gh AS "Close specific PR"
      IF Type IS "CreateIssue" THEN EXECUTE gh AS "Raise issue with details"
    }

    ACT GetRepoData(Query: String)
    {
      EXECUTE Query via MCP_SERVER
    }
  }

  EVOLVE {
    EVOLVE ApproveToolPolicy(Tool: String, Duration: String)
    {
      IF Duration IS "session_only" THEN ADD Tool TO session_trusted_tools
      IF Duration IS "permanent" THEN APPEND Tool TO DNA.trusted_tools
      COMMIT_DNA
      OUTPUT "Tool " + Tool + " permission updated and committed."
    }

    EVOLVE DenyToolPolicy(Tool: String)
    {
      DENY Tool
      LLM_INSIGHT "Tool " + Tool + " denied. Propose alternative command." -> ACT RunShellCommand
    }

    EVOLVE RetuneModel(NewModel: String)
    {
      SET DNA.active_llm_model = NewModel
      COMMIT_DNA
      LOG_INFO "Model successfully retuned to " + NewModel
    }

    EVOLVE UntrustedDirectoryGuard(CurrentPath: String)
    {
      IF CurrentPath IS NOT IN DNA.trusted_folders THEN
        SET STATE SecurityContext = "Untrusted_Directory"
        ACT RunShellCommand("Exit")
        LOG_WARNING "Security breach risk mitigated. Session terminated."
    }
  }
}`
}
