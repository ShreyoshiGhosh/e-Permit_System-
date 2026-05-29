import React, { useState } from 'react';
import { permitService } from '../services/api';
import { Loader2, CheckCircle, ShieldAlert, FileText, Settings, Briefcase } from 'lucide-react';

const HOT_PERMIT_FIELDS = [
    { name: 'checkingchecklist', type: 'text', label: 'Checking Checklist' },
    { name: 'checking', type: 'text', label: 'Checking' },
    { name: 'surroundingarea', type: 'text', label: 'Surrounding Area' },
    { name: 'hotsurroundingareachecklist', type: 'text', label: 'Surrounding Area Checklist' },
    { name: 'sewersmanholescbdandhotsurface', type: 'select', label: 'Sewers/Manholes/CBD/Hot Surface' },
    { name: 'sewersmanholescbdandhotsurfacechecklist', type: 'text', label: 'Sewers/Manholes Checklist' },
    { name: 'consideredhazardfrom', type: 'text', label: 'Considered Hazard From' },
    { name: 'equipmentelectricallyisolated', type: 'select', label: 'Equipment Electrically Isolated' },
    { name: 'firewaterhose_portableextinguishers', type: 'text', label: 'Fire Water Hose/Extinguishers' },
    { name: 'equipmentproperlydrained_depressurized', type: 'select', label: 'Properly Drained/Depressurized' },
    { name: 'checkforoilgas_trapped', type: 'select', label: 'Check for Trapped Oil/Gas' },
    { name: 'weldingmachinecheckedfor', type: 'text', label: 'Welding Machine Checked For' },
    { name: 'equipmentproperlysteamed_purged', type: 'select', label: 'Properly Steamed/Purged' },
    { name: 'shieldagainstsparks', type: 'select', label: 'Shield Against Sparks' },
    { name: 'propermeansofexit', type: 'select', label: 'Proper Means of Exit' },
    { name: 'ironsulphide', type: 'select', label: 'Iron Sulphide' },
    { name: 'gastest', type: 'text', label: 'Gas Test' },
    { name: 'clearancefordykewallcutting', type: 'select', label: 'Clearance for Dyke Wall Cutting' },
    { name: 'propertags_boards', type: 'select', label: 'Proper Tags/Boards' },
    { name: 'equipmentwaterflushed', type: 'select', label: 'Equipment Water Flushed' },
    { name: 'standbypersonal_firewatch', type: 'text', label: 'Standby Personal/Firewatch' },
    { name: 'portableequipment_nozzles', type: 'select', label: 'Portable Equipment/Nozzles' },
    { name: 'standbypersonal_vesselentry', type: 'select', label: 'Standby Vessel Entry' },
    { name: 'clearanceforroadcuttingfromtech_fire_concereneddept', type: 'select', label: 'Road Cutting Clearance' },
    { name: 'clearanceforareacivil_excavation', type: 'select', label: 'Civil/Excavation Clearance' },
    { name: 'equipment', type: 'text', label: 'Equipment' },
    { name: 'precautionagainstpublictraffic', type: 'select', label: 'Precaution: Public Traffic' },
    { name: 'ventilationandlightning', type: 'select', label: 'Ventilation and Lighting' },
    { name: 'precautionarytags_boards', type: 'select', label: 'Precautionary Tags' },
    { name: 'areacordonedof', type: 'select', label: 'Area Cordoned Off' },
    { name: 'clearanceforexcavation_electrical_concereneddept', type: 'select', label: 'Electrical Excavation Clearance' },
    { name: 'flame_sparkarrestor', type: 'select', label: 'Flame/Spark Arrestor' },
    { name: 'ppe', type: 'text', label: 'PPE' }
];

const COLD_PERMIT_FIELDS = [
    { name: 'workareainspected', type: 'select', label: 'Work Area Inspected' },
    { name: 'surroundingarea', type: 'text', label: 'Surrounding Area' },
    { name: 'surroundingareachecklist', type: 'text', label: 'Surrounding Area Checklist' },
    { name: 'equipmentelectricallyisolated', type: 'select', label: 'Equipment Electrically Isolated' },
    { name: 'runningwater', type: 'text', label: 'Running Water' },
    { name: 'runningwaterchecklist', type: 'text', label: 'Running Water Checklist' },
    { name: 'equipment', type: 'text', label: 'Equipment' },
    { name: 'equipmentchecklist', type: 'text', label: 'Equipment Checklist' },
    { name: 'equipmentproperty', type: 'text', label: 'Equipment Property' },
    { name: 'equipmentpropertychecklist', type: 'text', label: 'Equipment Property Checklist' },
    { name: 'equipmentwaterflushed', type: 'select', label: 'Equipment Water Flushed' },
    { name: 'ironsulphide', type: 'select', label: 'Iron Sulphide' },
    { name: 'equipmentproperlysteamed', type: 'select', label: 'Equipment Properly Steamed' },
    { name: 'gastest', type: 'text', label: 'Gas Test' },
    { name: 'standbyperson', type: 'text', label: 'Standby Person' },
    { name: 'ventilationandlighting', type: 'select', label: 'Ventilation & Lighting' },
    { name: 'areacordoned', type: 'select', label: 'Area Cordoned' },
    { name: 'radioisotopes', type: 'select', label: 'Radioisotopes' },
    { name: 'ppe', type: 'text', label: 'PPE' }
];


const IssuePermit = ({ user }) => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    // Form State mapped exactly to your DB schema
    const [formData, setFormData] = useState({
        // Block 1: Core Details
        issuedbydeparment: '',
        issuedbyarea: '',
        issuedtoarea: '',
        permitshift: '',
        locationofwork: '',
        jobdescription: '',
        isgastestrequired: false,
        ispermittoberecievedbyindividual: false,

        // Block 2: SAP Notifications
        withsapnotification: false,
        withsappmonotification: false,
        withsappmsuborder: false,
        withuoutsapnotification: false,
        reasonforwithoutsapnotification: '',

        // Block 3: Work Orders
        withworkordernumber: false,
        withoutworkordernumber: false,
        reasonforwithoutworkordernumber: '',

        // Specialized Permits State
        issuehotpermit: false,
        issuecoldpermit: false,
        // Auto-generate fields so React tracks them cleanly
        ...HOT_PERMIT_FIELDS.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {}),
        ...COLD_PERMIT_FIELDS.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {})
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData(prev => {
            const newData = { ...prev, [name]: type === 'checkbox' ? checked : value };

            if (type === 'checkbox' && checked) {
                // --- BLOCK 2 LOGIC ---
                if (name === 'withsapnotification') {
                    newData.withuoutsapnotification = false;
                }
                if (name === 'withuoutsapnotification') {
                    // If "Without" is checked, forcefully wipe out all SAP options
                    newData.withsapnotification = false;
                    newData.withsappmonotification = false;
                    newData.withsappmsuborder = false;
                }
                if (name === 'withsappmonotification') {
                    newData.withsappmsuborder = false; // Mutually exclusive with Sub Order
                    newData.withuoutsapnotification = false;
                }
                if (name === 'withsappmsuborder') {
                    newData.withsappmonotification = false; // Mutually exclusive with PMO
                    newData.withuoutsapnotification = false;
                }

                // --- BLOCK 3 LOGIC ---
                if (name === 'withworkordernumber') {
                    newData.withoutworkordernumber = false;
                }
                if (name === 'withoutworkordernumber') {
                    newData.withworkordernumber = false;
                }
                // --- BLOCK 4: HOT vs COLD LOGIC ---
                if (name === 'issuehotpermit') newData.issuecoldpermit = false;
                if (name === 'issuecoldpermit') newData.issuehotpermit = false;
            }

            // Auto-clear reason text boxes if they toggle back to the safe options
            if (!newData.withuoutsapnotification) newData.reasonforwithoutsapnotification = '';
            if (!newData.withoutworkordernumber) newData.reasonforwithoutworkordernumber = '';

            return newData;
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false);

        // Prepare payload for backend
        const payload = {
            ...formData,
            issuedtodeparment: formData.issuedbydeparment, // Auto-copied as requested
            requestedby: user.username,
            // Temporary defaults for hot/cold until we build that section
            issuecoldpermit: false,
            issuehotpermit: false
        };

        try {
            await permitService.create(payload);
            setSuccess(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Reset form after 3 seconds
            setTimeout(() => {
                setSuccess(false);
                setFormData({
                    issuedbydeparment: '', issuedbyarea: '', issuedtoarea: '', permitshift: '',
                    locationofwork: '', jobdescription: '', isgastestrequired: false, ispermittoberecievedbyindividual: false,
                    withsapnotification: false, withsappmonotification: false, withsappmsuborder: false,
                    withuoutsapnotification: false, reasonforwithoutsapnotification: '',
                    withworkordernumber: false, withoutworkordernumber: false, reasonforwithoutworkordernumber: ''
                });
            }, 3000);
        } catch (err) {
            console.error("Submission failed", err);
            alert("Failed to submit permit request. Please check console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 font-sans pb-20">

            {/* Header */}
            <div className="bg-slate-950 p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                    <h1 className="text-3xl font-black text-white tracking-tight uppercase">Issue New Permit</h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Complete the safety clearance form</p>
                </div>
            </div>

            {success && (
                <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-3xl flex items-center gap-4 animate-in slide-in-from-top-4">
                    <CheckCircle className="text-emerald-500" size={24} />
                    <div>
                        <h3 className="text-emerald-900 font-black uppercase tracking-tight">Permit Submitted Successfully</h3>
                        <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest">Your request has been routed for supervisor approval.</p>
                    </div>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">

                {/* ================= BLOCK 1: CORE DETAILS ================= */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                        <div className="p-2 bg-slate-100 text-slate-400 rounded-xl"><FileText size={20} /></div>
                        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">1. Core Work Details</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        {/* Departments & Shifts */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Issuing Department</label>
                            <select required name="issuedbydeparment" value={formData.issuedbydeparment} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none transition-all">
                                <option value="">Select Department...</option>
                                <option value="Electrical">Electrical</option>
                                <option value="Civil">Civil</option>
                                <option value="Mechanical">Mechanical</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Permit Shift</label>
                            <select required name="permitshift" value={formData.permitshift} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none transition-all">
                                <option value="">Select Shift...</option>
                                <option value="Morning">Morning</option>
                                <option value="Noon">Noon</option>
                                <option value="Night">Night</option>
                            </select>
                        </div>

                        {/* Areas & Locations */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Issued By Area</label>
                            <input required type="text" name="issuedbyarea" value={formData.issuedbyarea} onChange={handleChange} placeholder="Enter your area..." className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none transition-all" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Location of Work</label>
                            <input required type="text" name="locationofwork" value={formData.locationofwork} onChange={handleChange} placeholder="Specific location..." className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none transition-all" />
                        </div>
                    </div>

                    {/* Issued To Area Radio Buttons */}
                    <div className="space-y-3 pt-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Issued To Area (Select One)</label>
                        <div className="flex gap-4">
                            {['Plant A', 'Plant B', 'Plant C'].map(area => (
                                <label key={area} className={`flex-1 flex items-center justify-center p-4 rounded-2xl border cursor-pointer transition-all ${formData.issuedtoarea === area ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'}`}>
                                    <input type="radio" name="issuedtoarea" value={area} checked={formData.issuedtoarea === area} onChange={handleChange} className="hidden" />
                                    <span className="text-xs font-black uppercase tracking-widest">{area}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Job Description */}
                    <div className="space-y-2 pt-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Description</label>
                        <textarea required name="jobdescription" value={formData.jobdescription} onChange={handleChange} rows="3" placeholder="Describe the work to be done..." className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-slate-900 outline-none transition-all resize-none"></textarea>
                    </div>

                    {/* Block 1 Safety Toggles */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                            <input type="checkbox" name="isgastestrequired" checked={formData.isgastestrequired} onChange={handleChange} className="w-5 h-5 accent-slate-900" />
                            <span className="text-xs font-black text-slate-700 uppercase tracking-widest">Gas Test Required</span>
                        </label>
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                            <input type="checkbox" name="ispermittoberecievedbyindividual" checked={formData.ispermittoberecievedbyindividual} onChange={handleChange} className="w-5 h-5 accent-slate-900" />
                            <span className="text-xs font-black text-slate-700 uppercase tracking-widest">Received by Individual</span>
                        </label>
                    </div>
                </div>

                {/* ================= BLOCK 2: SAP NOTIFICATION ================= */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                        <div className="p-2 bg-slate-100 text-slate-400 rounded-xl"><Settings size={20} /></div>
                        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">2. SAP Notifications</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                            <input type="checkbox" name="withsapnotification" checked={formData.withsapnotification} onChange={handleChange} className="w-5 h-5 accent-slate-900" />
                            <span className="text-xs font-black text-slate-700 uppercase tracking-widest">With SAP Notification</span>
                        </label>
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-amber-200 bg-amber-50 cursor-pointer hover:bg-amber-100 transition-colors">
                            <input type="checkbox" name="withuoutsapnotification" checked={formData.withuoutsapnotification} onChange={handleChange} className="w-5 h-5 accent-amber-600" />
                            <span className="text-xs font-black text-amber-900 uppercase tracking-widest">Without SAP Notification</span>
                        </label>
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                            <input type="checkbox" name="withsappmonotification" checked={formData.withsappmonotification} onChange={handleChange} className="w-5 h-5 accent-slate-900" />
                            <span className="text-xs font-black text-slate-700 uppercase tracking-widest">With SAP PMO Notification</span>
                        </label>
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                            <input type="checkbox" name="withsappmsuborder" checked={formData.withsappmsuborder} onChange={handleChange} className="w-5 h-5 accent-slate-900" />
                            <span className="text-xs font-black text-slate-700 uppercase tracking-widest">With SAP PM Sub Order</span>
                        </label>
                    </div>

                    {formData.withuoutsapnotification && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                            <label className="text-[10px] font-black text-amber-600 uppercase tracking-widest flex items-center gap-2"><ShieldAlert size={12} /> Reason Required</label>
                            <input required type="text" name="reasonforwithoutsapnotification" value={formData.reasonforwithoutsapnotification} onChange={handleChange} placeholder="State reason for missing SAP..." className="w-full bg-white border border-amber-200 p-4 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none transition-all" />
                        </div>
                    )}
                </div>

                {/* ================= BLOCK 3: WORK ORDER ================= */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                        <div className="p-2 bg-slate-100 text-slate-400 rounded-xl"><Briefcase size={20} /></div>
                        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">3. Work Order Status</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                            <input type="checkbox" name="withworkordernumber" checked={formData.withworkordernumber} onChange={handleChange} className="w-5 h-5 accent-slate-900" />
                            <span className="text-xs font-black text-slate-700 uppercase tracking-widest">With Work Order No.</span>
                        </label>
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-amber-200 bg-amber-50 cursor-pointer hover:bg-amber-100 transition-colors">
                            <input type="checkbox" name="withoutworkordernumber" checked={formData.withoutworkordernumber} onChange={handleChange} className="w-5 h-5 accent-amber-600" />
                            <span className="text-xs font-black text-amber-900 uppercase tracking-widest">Without Work Order No.</span>
                        </label>
                    </div>

                    {formData.withoutworkordernumber && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                            <label className="text-[10px] font-black text-amber-600 uppercase tracking-widest flex items-center gap-2"><ShieldAlert size={12} /> Reason Required</label>
                            <input required type="text" name="reasonforwithoutworkordernumber" value={formData.reasonforwithoutworkordernumber} onChange={handleChange} placeholder="State reason for missing Work Order..." className="w-full bg-white border border-amber-200 p-4 rounded-2xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-amber-500 outline-none transition-all" />
                        </div>
                    )}
                </div>
                {/* ================= BLOCK 4: PERMIT TYPE (HOT / COLD) ================= */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                        <div className="p-2 bg-slate-100 text-slate-400 rounded-xl"><Settings size={20} /></div>
                        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">4. Specialized Permit Type</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-orange-200 bg-orange-50 cursor-pointer hover:bg-orange-100 transition-colors">
                            <input type="checkbox" name="issuehotpermit" checked={formData.issuehotpermit} onChange={handleChange} className="w-5 h-5 accent-orange-600" />
                            <span className="text-xs font-black text-orange-900 uppercase tracking-widest">Issue Hot Permit</span>
                        </label>
                        <label className="flex items-center gap-4 p-4 rounded-2xl border border-blue-200 bg-blue-50 cursor-pointer hover:bg-blue-100 transition-colors">
                            <input type="checkbox" name="issuecoldpermit" checked={formData.issuecoldpermit} onChange={handleChange} className="w-5 h-5 accent-blue-600" />
                            <span className="text-xs font-black text-blue-900 uppercase tracking-widest">Issue Cold Permit</span>
                        </label>
                    </div>

                    {/* Dynamic Rendering of Hot Permit Fields */}
                    {formData.issuehotpermit && (
                        <div className="space-y-6 pt-4 border-t border-orange-100 animate-in fade-in slide-in-from-top-4">
                            <h3 className="text-sm font-black text-orange-600 uppercase tracking-widest text-center mb-6">Hot Permit Safety Checklist</h3>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                                {HOT_PERMIT_FIELDS.map(field => (
                                    <div key={field.name} className="space-y-2">
                                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{field.label}</label>
                                        {field.type === 'text' ? (
                                            <input type="text" name={field.name} value={formData[field.name]} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs font-bold focus:ring-2 focus:ring-orange-500 outline-none" placeholder="..." />
                                        ) : (
                                            <select name={field.name} value={formData[field.name]} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs font-bold focus:ring-2 focus:ring-orange-500 outline-none">
                                                <option value="">Select...</option>
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                                <option value="N/A">Not Applicable</option>
                                            </select>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Dynamic Rendering of Cold Permit Fields */}
                    {formData.issuecoldpermit && (
                        <div className="space-y-6 pt-4 border-t border-blue-100 animate-in fade-in slide-in-from-top-4">
                            <h3 className="text-sm font-black text-blue-600 uppercase tracking-widest text-center mb-6">Cold Permit Safety Checklist</h3>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                                {COLD_PERMIT_FIELDS.map(field => (
                                    <div key={field.name} className="space-y-2">
                                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{field.label}</label>
                                        {field.type === 'text' ? (
                                            <input type="text" name={field.name} value={formData[field.name]} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none" placeholder="..." />
                                        ) : (
                                            <select name={field.name} value={formData[field.name]} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none">
                                                <option value="">Select...</option>
                                                <option value="Yes">Yes</option>
                                                <option value="No">No</option>
                                                <option value="N/A">Not Applicable</option>
                                            </select>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Submit Action */}
                <div className="flex justify-end pt-4">
                    <button type="submit" disabled={loading} className="bg-slate-950 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-slate-800 transition-all flex items-center gap-3 disabled:opacity-50">
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle size={20} />}
                        Submit Permit Request
                    </button>
                </div>
            </form>
        </div>
    );
};

export default IssuePermit;
