export default class ENV{
    public static Site_URL = process.env.SiteURL || '';
    public static Email = process.env.Email || '';
    public static Password = process.env.Password || '';
    public static Browser = process.env.Browser || '';
    public static OE = process.env.OE || '';
    public static ENV = process.env.ENV || '';
    public static DATA_PATH = process.env.DATA_PATH || '';
    public static CDA = process.env.CDA || '';
    public static SEQUENCING = process.env.SEQUENCING || '';
}