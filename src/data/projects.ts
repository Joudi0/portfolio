import { ProjectDetails } from '../types';

export const PROJECTS_DATA: Record<string, ProjectDetails> = {
  facilityflux: {
    title: "FacilityFlux: Multi-Tenant Residential & Facility SaaS",
    subtitle: "Full-Stack & SaaS Architect · C# / .NET 10 / PostgreSQL",
    role: "Full-Stack & SaaS Architect",
    architecture:
      "FacilityFlux is a multi-tenant B2B SaaS for residential towers to manage access, amenities, and resident/employee operations. Generated with ReshkoEngine as a Layered N-Tier .NET 10 solution (DAL · BLL · Web API · Shared) on PostgreSQL.",
    codeSnippet: `// Multi-tenant RLS via JWT TenantID claims
public async Task<IEnumerable<AmenityBookingDto>> GetBookingsAsync()
{
    var tenantId = _tenantContext.TenantId
        ?? throw new UnauthorizedAccessException("Missing TenantID claim.");

    // PostgreSQL RLS policies enforce tenant isolation at the DB layer
    return await _db.AmenityBookings
        .AsNoTracking()
        .Where(b => b.TenantId == tenantId)
        .OrderByDescending(b => b.StartsAt)
        .Select(b => b.ToDto())
        .ToListAsync();
}`,
    highlights: [
      "Multi-tenant Row-Level Security (RLS) via JWT TenantID claims",
      "Layered N-Tier .NET 10 Web API + native PostgreSQL (PL/pgSQL)",
      "Zero-trust ownership rules, rate limiting, and audit logging",
      "Built and deployed end-to-end in under 48 hours using ReshkoEngine"
    ],
    skills: ["C#", ".NET 10", "PostgreSQL", "RESTful API", "SaaS Development"],
    published: "Sep 16, 2026",
    moreBy: [
      { id: "reshko", title: "ReshkoEngine" },
      { id: "theraassure", title: "TheraAssure" },
      { id: "dvld", title: "DVLD Licensing Platform" }
    ],
    securityNote:
      "Zero-trust ownership rules, JWT TenantID claims, rate limiting, and audit logging protect multi-tenant residential operations.",
    liveUrl: "https://facilityflux.joudi.dev",
    liveUrlLabel: "Live Demo ↗"
  },
  dvld: {
    title: "DVLD: Licensing Platform (.NET 10 & React)",
    subtitle: "Full-Stack Architect & .NET Engineer · React / ASP.NET Core / MS SQL Server",
    role: "Full-Stack Architect & .NET Engineer",
    architecture:
      "Production-grade licensing platform (Live demo: dvld.joudi.dev). Frontend: React, TypeScript & Tailwind CSS with dynamic data grids and server-side filtering. Backend: ASP.NET Core (.NET 10) Layered N-Tier solution (DAL · BLL · Web API · Shared) generated with ReshkoEngine. Database: MS SQL Server with 121+ parameterized Stored Procedures & ADO.NET; batch-loading to eliminate N+1 queries.",
    codeSnippet: `// ASP.NET Core Rate Limiter & IDOR Mitigation Endpoint Policy
[Authorize]
[HttpGet("drivers/{driverId}/licenses")]
[ProducesResponseType(typeof(IEnumerable<DriverLicenseDto>), StatusCodes.Status200OK)]
[ProducesResponseType(StatusCodes.Status403Forbidden)]
public async Task<IActionResult> GetDriverLicenses(int driverId, [FromHeader(Name = "X-Trace-Id")] string traceId)
{
    // IDOR Protection: Verify authenticated User Context matches requested DriverId
    var currentUserId = User.FindFirstValue(ClaimTypes.NameIdentifier);
    if (!await _driverService.IsUserAuthorizedForDriverAsync(currentUserId, driverId))
    {
        _logger.LogWarning("Potential IDOR attempt detected. TraceId: {TraceId}, User: {UserId}, TargetDriver: {Target}", 
            traceId, currentUserId, driverId);
        return Forbid();
    }

    var licenses = await _driverService.GetLicensesByDriverIdAsync(driverId);
    return Ok(licenses);
}`,
    highlights: [
      "Frontend: React, TypeScript & Tailwind CSS with dynamic data grids and server-side filtering",
      "Backend: ASP.NET Core (.NET 10) Layered N-Tier solution (DAL · BLL · Web API · Shared) generated with ReshkoEngine",
      "Database: MS SQL Server with 121+ parameterized Stored Procedures & ADO.NET; batch-loading to eliminate N+1 queries",
      "Security & Telemetry: RBAC, dual-token JWT auth, IDOR mitigations, and automated in-database error logging"
    ],
    skills: ["Full-Stack Development", "ASP.NET", "React", "Microsoft SQL Server", "C#"],
    published: "Aug 29, 2026",
    moreBy: [
      { id: "reshko", title: "ReshkoEngine" },
      { id: "facilityflux", title: "FacilityFlux" },
      { id: "dvld-desktop", title: "DVLD Desktop (WinForms)" }
    ],
    securityNote:
      "RBAC, dual-token JWT auth, IDOR mitigations, and automated in-database error logging harden the licensing platform.",
    liveUrl: "https://dvld.joudi.dev",
    liveUrlLabel: "Live Demo ↗",
    repoUrl: "https://github.com/Joudi0/DVLD-Full-Backend",
    repoUrlLabel: "Backend GitHub Repo ↗"
  },
  reshko: {
    title: "ReshkoEngine — Deterministic .NET 10 Backend Compiler",
    subtitle: "Creator & Core Backend Engineer · C# / .NET 10 · 77,000 lines · UAE Patent Pending P2026-04176",
    role: "Creator & Core Backend Engineer",
    architecture:
      "ReshkoEngine is a proprietary 77,000-line deterministic compiler that turns a live database schema (or a natural-language prompt) into a production-ready Layered N-Tier .NET 10 solution: DAL, BLL, Web API and Shared projects. A constrained AI planner (RAMP) assists only at the authoring stage by proposing a plan that is validated before use; compilation itself is zero-AI and deterministic. A typical run emits 50K+ lines of code in seconds with zero compiler warnings.",
    codeSnippet: `-- Excerpt of generated output (sample schema: projects -> invoices).
-- Composite foreign key: an invoice can only reference a project owned
-- by the same tenant. PostgreSQL enforces the boundary, not app code.
ALTER TABLE projects
    ADD CONSTRAINT uq_projects_tenant_id UNIQUE (tenant_id, id);

ALTER TABLE invoices
    ADD CONSTRAINT fk_invoices_project_same_tenant
    FOREIGN KEY (tenant_id, project_id) REFERENCES projects (tenant_id, id);

// Generated data access (.NET 10 + Npgsql): the caller's tenant is part of
// every lookup, so a guessed id from another tenant returns nothing.
await using var cmd = dataSource.CreateCommand(
    "SELECT id, project_id, amount FROM invoices WHERE id = $1 AND tenant_id = $2");
cmd.Parameters.Add(new NpgsqlParameter { Value = invoiceId });
cmd.Parameters.Add(new NpgsqlParameter { Value = tenantId });

await using var reader = await cmd.ExecuteReaderAsync(ct);
if (!await reader.ReadAsync(ct))
    return null; // not found or not yours: same response, no enumeration`,
    highlights: [
      "77,000-line deterministic compiler: zero AI at compile time",
      "RAMP: constrained, AI-assisted authoring that turns a live schema or natural-language prompt into a validated build plan",
      "Generates 50K+ LOC Layered N-Tier .NET 10 solutions (DAL · BLL · Web API · Shared) in seconds with 0 compiler warnings",
      "Security by construction: AES-GCM field encryption with automatic column widening, composite-FK BOLA/IDOR guards and TOTP 2FA",
      "Stripe & Paymob billing integrations and tri-state V0 migrations",
      "Backed by UAE Patent Application P2026-04176 (filed Dec 12, 2026)"
    ],
    skills: ["C#", ".NET 10", "Compiler Design", "PostgreSQL", "SQL Server", "MySQL", "MariaDB", "Oracle"],
    moreBy: [
      { id: "theraassure", title: "TheraAssure" },
      { id: "facilityflux", title: "FacilityFlux" },
      { id: "dvld", title: "DVLD Licensing Platform" }
    ],
    dbSupport: [
      "PostgreSQL (Npgsql, PL/pgSQL functions, RETURNING)",
      "SQL Server (T-SQL stored procedures, SCOPE_IDENTITY())",
      "MySQL (stored procedures, LAST_INSERT_ID())",
      "MariaDB",
      "Oracle"
    ],
    designPatterns: [
      "Plan → Validate → Compile: AI output is constrained to a schema-validated plan before deterministic emission",
      "Strategy Pattern: per-engine generators behind a single IDatabaseGenerator contract",
      "Factory Pattern: provider selection resolved once, at the compiler boundary",
      "Facade Pattern: one orchestration entry point for full-solution generation"
    ],
    classArchitecture: [
      "Schema Introspection — live metadata across five database engines",
      "RAMP Planner — constrained AI-assisted authoring → validated plan",
      "Deterministic Core — zero-AI emission of DAL · BLL · Web API · Shared",
      "Security Emitters — AES-GCM, composite-FK BOLA/IDOR guards, TOTP 2FA",
      "Billing Emitters — Stripe & Paymob integrations",
      "Migrations — tri-state V0 migrations",
      "Solution Builder — .slnx output, 0 compiler warnings"
    ],
    solutionStructure: `MySolution/
├── MySolution.slnx                  # .NET 10 solution file
│
├── DAL (Data Access Layer)          # Async data access for the selected engine
├── BLL (Business Logic Layer)       # Domain logic, DTO mapping, ownership (BOLA/IDOR) guards
├── WebAPI (Presentation Layer)      # Controllers, JWT & TOTP 2FA, authorization policies
└── Shared (Contracts)               # DTOs, contracts, AES-GCM & hashing helpers`,
    securityNote:
      "Generated code ships with parameterized data access, AES-GCM field-level encryption with automatic column widening, composite-FK BOLA/IDOR ownership guards and TOTP 2FA. Proprietary, closed-source IP protected by UAE Patent Application P2026-04176.",
    isPrivate: true
  },
  theraassure: {
    title: "TheraAssure — AI Clinical Supervision Platform",
    subtitle: "Co-Founder & CTO · .NET 10 / PostgreSQL / Regulated AI · Pre-launch",
    role: "Co-Founder & CTO",
    published: "Sep 2026 – Present",
    architecture:
      "TheraAssure is a pre-launch AI clinical supervision platform for therapists in the Gulf and Europe, co-founded with a consultant psychologist. The AI layer is an isolated, swappable module (Claude, ElevenLabs, Hume) that only receives scrubbed input: names and PII are removed before any provider call. Sensitive fields are encrypted at the field level with AES-GCM, and asynchronous work runs on a PostgreSQL-backed multi-instance job pipeline.",
    codeSnippet: `// Representative patterns (standard .NET 10 / PostgreSQL), not proprietary source.

// 1. Field-level encryption with the built-in AES-GCM primitive.
//    Stored layout: nonce (12 bytes) | tag (16 bytes) | ciphertext.
public static byte[] EncryptField(
    ReadOnlySpan<byte> plaintext, byte[] key, ReadOnlySpan<byte> associatedData)
{
    var output = new byte[12 + 16 + plaintext.Length];
    Span<byte> nonce = output.AsSpan(0, 12);
    Span<byte> tag = output.AsSpan(12, 16);
    RandomNumberGenerator.Fill(nonce);

    using var aes = new AesGcm(key, tagSizeInBytes: 16);
    aes.Encrypt(nonce, plaintext, output.AsSpan(28), tag, associatedData);
    return output;
}

-- 2. Multi-instance job pipeline: each worker claims a job exactly once.
UPDATE jobs
SET    status = 'running', locked_at = now()
WHERE  id = (
    SELECT id FROM jobs
    WHERE  status = 'queued'
    ORDER  BY created_at
    LIMIT  1
    FOR UPDATE SKIP LOCKED)
RETURNING id, payload;`,
    highlights: [
      "Isolated, swappable AI module across Claude, ElevenLabs and Hume: providers change without touching clinical logic",
      "PII and name scrubbing ahead of every third-party model call",
      "Field-level AES-GCM encryption for sensitive clinical data",
      "PostgreSQL-backed multi-instance job pipeline for asynchronous workloads",
      "650+ .NET tests and 230+ SQL checks"
    ],
    skills: ["C#", ".NET 10", "PostgreSQL", "AES-GCM", "AI Integration", "HealthTech"],
    moreBy: [
      { id: "reshko", title: "ReshkoEngine" },
      { id: "facilityflux", title: "FacilityFlux" },
      { id: "dvld", title: "DVLD Licensing Platform" }
    ],
    securityNote:
      "Designed for regulated clinical data: PII scrubbing before every AI call, field-level AES-GCM encryption, and an isolated AI boundary that keeps provider changes out of the core domain.",
    isPrivate: true
  },
  "dvld-desktop": {
    title: "DVLD Desktop (WinForms)",
    subtitle: "Full-Stack .NET Framework Developer · WinForms / SQL Server",
    role: "Full-Stack .NET Framework Developer",
    architecture:
      "The original desktop DVLD application: a layered .NET Framework WinForms client over a SQL Server database of 15+ tables.",
    codeSnippet: `// WinForms desktop layered over MS SQL Server (15+ tables)
public async Task<DataTable> LoadApplicationsAsync(string searchTerm, int page, int pageSize)
{
    using var connection = new SqlConnection(_connectionString);
    using var command = new SqlCommand("SP_Applications_GetPaged", connection)
    {
        CommandType = CommandType.StoredProcedure
    };

    command.Parameters.AddWithValue("@SearchTerm", searchTerm ?? (object)DBNull.Value);
    command.Parameters.AddWithValue("@Page", page);
    command.Parameters.AddWithValue("@PageSize", pageSize);

    var table = new DataTable();
    await connection.OpenAsync();
    using var reader = await command.ExecuteReaderAsync();
    table.Load(reader);
    return table;
}`,
    highlights: [
      "Full DVLD Desktop Application built with .NET Framework",
      "MS SQL Server database with more than 15 tables",
      "Desktop companion for licensing workflows and data entry"
    ],
    skills: [".NET Framework", "C#", "Microsoft SQL Server", "Database Design"],
    published: "Jul 10, 2026",
    moreBy: [
      { id: "dvld", title: "DVLD Licensing Platform" },
      { id: "reshko", title: "ReshkoEngine" },
      { id: "facilityflux", title: "FacilityFlux" }
    ],
    securityNote:
      "Parameterized stored procedures and layered WinForms access patterns protect licensing data on the desktop client.",
    repoUrl: "https://github.com/Joudi0/DVLD-Project",
    repoUrlLabel: "GitHub Repo ↗"
  },
  crm: {
    title: "Multi-Tenant Real Estate CRM",
    subtitle: "B2B Property Management · Row-Level Security & Automated Workflows",
    architecture: "A B2B property management system with strict row-level security and automated workflows, backed by a 25+ table relational schema with row-level tenant isolation.",
    codeSnippet: `-- Row-Level Isolation Token Implementation via SQL Views & Triggers
CREATE VIEW dbo.vw_TenantTransactions AS
SELECT 
    TransactionID,
    CompanyID,
    CustomerName,
    Amount,
    CreatedAt
FROM dbo.Transactions WITH (NOLOCK)
WHERE CompanyID = CAST(SESSION_CONTEXT(N'CurrentCompanyID') AS INT);

-- Enforce Global CompanyID Tracking Token on Insert
CREATE TRIGGER trg_EnforceTenantIsolation
ON dbo.Transactions
FOR INSERT AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (
        SELECT 1 FROM inserted 
        WHERE CompanyID <> CAST(SESSION_CONTEXT(N'CurrentCompanyID') AS INT)
    )
    BEGIN
        RAISERROR ('Tenant Access Violation: Invalid CompanyID Token.', 16, 1);
        ROLLBACK TRANSACTION;
    END
END;`,
    highlights: [
      "Architected a 25+ tables enterprise schema with strict tenant boundaries.",
      "Guaranteed absolute multi-tenant data separation via global CompanyID tracking tokens.",
      "Zero-latency overhead using SQL Server SESSION_CONTEXT and indexed tenant partitioning."
    ],
    securityNote: "Prevents cross-tenant data leaks at the physical database tier. Source schema provided as conceptual architecture."
  }
};
